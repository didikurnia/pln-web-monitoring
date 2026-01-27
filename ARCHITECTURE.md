# Cloud Run Architecture

```mermaid
graph TB
    subgraph "GitHub"
        A[Push to main branch]
    end

    subgraph "Google Cloud Build"
        B[Trigger Build]
        C[Build Docker Image]
        D[Push to Container Registry]
    end

    subgraph "Google Container Registry"
        E[gcr.io/PROJECT_ID/pln-web-monitoring]
    end

    subgraph "Google Cloud Run"
        F[Deploy Service]
        G[pln-web-monitoring Service]
        H[Auto-scaling Instances]
    end

    subgraph "Users"
        I[Internet Traffic]
        J[HTTPS Endpoint]
    end

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    I --> J
    J --> H

    style A fill:#24292e,stroke:#fff,color:#fff
    style G fill:#4285F4,stroke:#fff,color:#fff
    style H fill:#34A853,stroke:#fff,color:#fff
    style E fill:#EA4335,stroke:#fff,color:#fff
```

## Architecture Components

### 1. Source Control (GitHub)

- Code repository
- Triggers builds on push to main

### 2. Cloud Build

- Automated builds
- Executes `cloudbuild.yaml`
- Multi-stage Docker builds

### 3. Container Registry

- Stores Docker images
- Version tagged by commit SHA

### 4. Cloud Run

- **Service**: `pln-web-monitoring`
- **Port**: 8080 (dynamic via $PORT)
- **Scaling**: 0-10 instances
- **Memory**: 512Mi
- **CPU**: 1

### 5. Request Flow

```
User Request → Cloud Run Load Balancer → Container Instance → Nginx → React App
```

### 6. Container Composition

```
┌──────────────────────────────────┐
│   nginx:alpine (Production)     │
├──────────────────────────────────┤
│  /usr/share/nginx/html           │
│    ├── index.html                │
│    ├── static/js/                │
│    ├── static/css/               │
│    └── ...                       │
├──────────────────────────────────┤
│  nginx config (PORT-aware)       │
│    - Listens on $PORT            │
│    - React Router support        │
│    - Gzip compression            │
│    - Static asset caching        │
└──────────────────────────────────┘
```

## Deployment Flow

```
┌─────────────┐
│   Developer │
└──────┬──────┘
       │ git push
       ▼
┌─────────────┐
│   GitHub    │
└──────┬──────┘
       │ webhook
       ▼
┌─────────────────────────────────┐
│       Cloud Build Trigger       │
│  ┌───────────────────────────┐  │
│  │ 1. Clone repository       │  │
│  │ 2. docker build           │  │
│  │ 3. docker push to GCR     │  │
│  │ 4. gcloud run deploy      │  │
│  └───────────────────────────┘  │
└──────┬──────────────────────────┘
       │
       ▼
┌─────────────────────────────────┐
│     Container Registry (GCR)    │
│  gcr.io/PROJECT_ID/             │
│    pln-web-monitoring:SHA       │
│    pln-web-monitoring:latest    │
└──────┬──────────────────────────┘
       │
       ▼
┌─────────────────────────────────┐
│         Cloud Run Service       │
│  ┌───────────────────────────┐  │
│  │ Auto-scaling              │  │
│  │ ┌────┐ ┌────┐ ┌────┐     │  │
│  │ │ C1 │ │ C2 │ │ C3 │ ... │  │
│  │ └────┘ └────┘ └────┘     │  │
│  │ Containers (0-10)         │  │
│  └───────────────────────────┘  │
└──────┬──────────────────────────┘
       │
       ▼
┌─────────────┐
│    Users    │
│  (Internet) │
└─────────────┘
```

## Environment Variables Flow

```
Build Time (in cloudbuild.yaml)
    ↓
React Build Process (yarn build)
    ↓
Compiled into static files
    ↓
Runtime (Cloud Run)
    ↓
$PORT → nginx configuration
    ↓
nginx listens on dynamic port
```

## Scaling Behavior

```
No Traffic:
  Instances: 0 (scaled to zero)
  Cost: $0

Low Traffic (1-50 req/s):
  Instances: 1-2
  Cold start: ~1-2s

Medium Traffic (50-200 req/s):
  Instances: 3-5

High Traffic (200-800 req/s):
  Instances: 6-10 (max)
  CPU: Auto-scales per instance
```

## Cost Breakdown

```
Pricing Components:
├── CPU: $0.00002400 per vCPU-second
├── Memory: $0.00000250 per GiB-second
├── Requests: $0.40 per million requests
└── Networking: Free (first 100GB/month)

Example Monthly Cost (Low Traffic):
├── 100,000 requests
├── Avg 200ms response time
├── 512Mi memory, 1 CPU
└── Estimated: ~$2-5/month
```

## Security Layers

```
┌──────────────────────────────────────┐
│         Cloud Run Platform           │
│  ┌────────────────────────────────┐  │
│  │  Automatic DDoS Protection     │  │
│  └────────────────────────────────┘  │
│  ┌────────────────────────────────┐  │
│  │  Automatic HTTPS/TLS           │  │
│  └────────────────────────────────┘  │
│  ┌────────────────────────────────┐  │
│  │  IAM Authentication (Optional) │  │
│  └────────────────────────────────┘  │
└──────────────────────────────────────┘
           ↓
┌──────────────────────────────────────┐
│         Container Security           │
│  ┌────────────────────────────────┐  │
│  │  nginx Security Headers        │  │
│  │  - X-Frame-Options             │  │
│  │  - X-Content-Type-Options      │  │
│  │  - X-XSS-Protection            │  │
│  └────────────────────────────────┘  │
└──────────────────────────────────────┘
```

## Monitoring & Observability

```
Cloud Run Service
    ↓
Cloud Logging (Automatic)
    ├── Container logs
    ├── Request logs
    └── System logs

Cloud Monitoring (Automatic)
    ├── Request count
    ├── Request latency
    ├── Container CPU
    ├── Container Memory
    └── Instance count

Cloud Trace (Optional)
    └── Request traces
```

## Regional Deployment

```
Recommended for Indonesia:

Primary:   asia-southeast2 (Jakarta)
           ├── Lowest latency for Indonesian users
           └── Full Cloud Run support

Backup:    asia-southeast1 (Singapore)
           ├── Fallback option
           └── Regional redundancy
```
