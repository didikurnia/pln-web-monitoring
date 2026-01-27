# Google Cloud Run Deployment Guide

This guide covers deploying the PLN Web Monitoring application to Google Cloud Run with continuous deployment from GitHub.

## 📋 Prerequisites

1. **Google Cloud Account** with billing enabled
2. **GitHub Repository** - Your code repository
3. **gcloud CLI** - [Install](https://cloud.google.com/sdk/docs/install)

## 🚀 Quick Deployment (Recommended)

### Step 1: Set Up Cloud Build Trigger (UI)

Based on your screenshot, configure:

1. **Source repository**: Connect your GitHub repository
2. **Branch**: `^main$`
3. **Build Type**: Dockerfile
4. **Source location**: `/Dockerfile` (root directory)

> ✅ The Dockerfile in the root is already optimized for Cloud Run!

### Step 2: Deploy via Cloud Build

Once the trigger is set up, every push to `main` will:

1. Build the Docker image
2. Push to Google Container Registry
3. Deploy to Cloud Run automatically

## 🔧 Manual Deployment (Alternative)

If you prefer manual deployment or testing:

### 1. Install gcloud CLI

```bash
# Install gcloud CLI
# Visit: https://cloud.google.com/sdk/docs/install

# Initialize gcloud
gcloud init

# Login
gcloud auth login
```

### 2. Set Project Variables

```bash
# Set your project ID
export PROJECT_ID="your-project-id"
export REGION="asia-southeast2"  # Jakarta region
export SERVICE_NAME="pln-web-monitoring"

# Set project
gcloud config set project $PROJECT_ID
```

### 3. Enable Required APIs

```bash
# Enable Cloud Run API
gcloud services enable run.googleapis.com

# Enable Container Registry API
gcloud services enable containerregistry.googleapis.com

# Enable Cloud Build API
gcloud services enable cloudbuild.googleapis.com
```

### 4. Build and Deploy

**Option A: Using Cloud Build (Recommended)**

```bash
# Build using Cloud Build (faster, uses Google infrastructure)
gcloud builds submit --config cloudbuild.yaml

# The cloudbuild.yaml handles building AND deploying
```

**Option B: Build Locally + Deploy**

```bash
# Build locally
docker build -t gcr.io/$PROJECT_ID/$SERVICE_NAME:latest .

# Push to Container Registry
docker push gcr.io/$PROJECT_ID/$SERVICE_NAME:latest

# Deploy to Cloud Run
gcloud run deploy $SERVICE_NAME \
  --image gcr.io/$PROJECT_ID/$SERVICE_NAME:latest \
  --region $REGION \
  --platform managed \
  --allow-unauthenticated \
  --port 8080 \
  --memory 512Mi \
  --cpu 1 \
  --max-instances 10 \
  --min-instances 0
```

### 5. Get Service URL

```bash
# Get the deployed URL
gcloud run services describe $SERVICE_NAME \
  --region $REGION \
  --format 'value(status.url)'
```

## 🔄 Continuous Deployment Setup

### Using Cloud Build Trigger (Automated)

1. **Go to Cloud Build > Triggers** in Google Cloud Console
2. **Connect Repository**: Link your GitHub repository
3. **Create Trigger**:
   - **Name**: `pln-web-monitoring-deploy`
   - **Event**: Push to branch
   - **Branch**: `^main$`
   - **Configuration**: Cloud Build configuration file
   - **Location**: `/cloudbuild.yaml`

4. **Save** - Now every push to `main` auto-deploys!

### GitHub Actions (Alternative)

If you prefer GitHub Actions, here's a workflow:

```yaml
# .github/workflows/deploy-cloud-run.yml
name: Deploy to Cloud Run

on:
  push:
    branches:
      - main

env:
  PROJECT_ID: your-project-id
  SERVICE_NAME: pln-web-monitoring
  REGION: asia-southeast2

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - id: auth
        uses: google-github-actions/auth@v1
        with:
          credentials_json: ${{ secrets.GCP_SA_KEY }}

      - name: Set up Cloud SDK
        uses: google-github-actions/setup-gcloud@v1

      - name: Build and Deploy to Cloud Run
        run: |
          gcloud builds submit --config cloudbuild.yaml
```

## ⚙️ Configuration

### Environment Variables

Set environment variables in Cloud Run:

```bash
# Set environment variables
gcloud run services update $SERVICE_NAME \
  --region $REGION \
  --set-env-vars "REACT_APP_BACKEND_URL=https://your-backend-url.com"
```

> **Note**: For React apps, environment variables must be set at BUILD time, not runtime. Update `cloudbuild.yaml` to pass build args.

### Custom Domain

```bash
# Map custom domain
gcloud run domain-mappings create \
  --service $SERVICE_NAME \
  --domain your-domain.com \
  --region $REGION
```

### Authentication

To require authentication:

```bash
# Remove public access
gcloud run services remove-iam-policy-binding $SERVICE_NAME \
  --region $REGION \
  --member allUsers \
  --role roles/run.invoker

# Add specific users
gcloud run services add-iam-policy-binding $SERVICE_NAME \
  --region $REGION \
  --member user:email@example.com \
  --role roles/run.invoker
```

## 📊 Monitoring & Logs

### View Logs

```bash
# Stream logs
gcloud run services logs tail $SERVICE_NAME --region $REGION

# Read recent logs
gcloud run services logs read $SERVICE_NAME --region $REGION --limit 50
```

### Metrics

View metrics in Cloud Console:

- **Cloud Run > Your Service > Metrics**
- Monitor: Requests, Latency, Memory, CPU

## 🔍 Troubleshooting

### Build Fails

```bash
# Check build logs
gcloud builds list --limit 5
gcloud builds log <BUILD_ID>
```

### Service Not Responding

```bash
# Check service status
gcloud run services describe $SERVICE_NAME --region $REGION

# Check container logs
gcloud run services logs read $SERVICE_NAME --region $REGION --limit 100
```

### Port Issues

Cloud Run requires:

- Container listens on `$PORT` environment variable (already configured)
- Default: port 8080
- Our nginx config uses `${PORT}` variable ✅

## 💰 Cost Optimization

### Free Tier

- 2 million requests/month
- 360,000 GB-seconds memory
- 180,000 vCPU-seconds

### Settings for Cost Optimization

```bash
gcloud run services update $SERVICE_NAME \
  --region $REGION \
  --min-instances 0 \        # Scale to zero when idle
  --max-instances 10 \       # Limit max instances
  --memory 512Mi \           # Optimize memory
  --cpu 1 \                  # Single CPU sufficient
  --concurrency 80           # Handle 80 requests per instance
```

## 🔒 Security Best Practices

### 1. Use Secret Manager for Sensitive Data

```bash
# Create secret
echo -n "sensitive-value" | gcloud secrets create my-secret --data-file=-

# Grant Cloud Run access
gcloud secrets add-iam-policy-binding my-secret \
  --member serviceAccount:PROJECT_NUMBER-compute@developer.gserviceaccount.com \
  --role roles/secretmanager.secretAccessor

# Use in Cloud Run
gcloud run services update $SERVICE_NAME \
  --region $REGION \
  --update-secrets REACT_APP_API_KEY=my-secret:latest
```

### 2. Enable VPC Connector (Optional)

For private backend connections:

```bash
# Create VPC connector
gcloud compute networks vpc-access connectors create my-connector \
  --region $REGION \
  --network default \
  --range 10.8.0.0/28

# Use in Cloud Run
gcloud run services update $SERVICE_NAME \
  --region $REGION \
  --vpc-connector my-connector
```

## 📝 Key Files for Cloud Run

| File                   | Purpose                              | Location       |
| ---------------------- | ------------------------------------ | -------------- |
| `Dockerfile`           | Production build for Cloud Run       | Root directory |
| `cloudbuild.yaml`      | Build & deploy configuration         | Root directory |
| `nginx-cloud-run.conf` | Nginx config with PORT variable      | Root directory |
| `docker-entrypoint.sh` | Startup script for PORT substitution | Root directory |
| `.gcloudignore`        | Files to exclude from build          | Root directory |

## ✅ Deployment Checklist

Before deploying:

- [ ] GitHub repository connected to Cloud Build
- [ ] `cloudbuild.yaml` in repository root
- [ ] `Dockerfile` in repository root
- [ ] Cloud Build API enabled
- [ ] Cloud Run API enabled
- [ ] Container Registry API enabled
- [ ] Service account has necessary permissions
- [ ] Region selected (asia-southeast2 recommended for Indonesia)
- [ ] Environment variables configured (if needed)

## 🎯 What Makes This Cloud Run Ready?

✅ **PORT Environment Variable**: Nginx listens on `$PORT` (Cloud Run requirement)  
✅ **Health Check**: `/healthz` endpoint included  
✅ **Stateless**: No local state storage  
✅ **Fast Startup**: Optimized multi-stage build  
✅ **Root Dockerfile**: Located at repository root for Cloud Build  
✅ **Automatic HTTPS**: Cloud Run provides SSL certificates  
✅ **Auto-scaling**: Scales to zero, saves costs

## 🌐 Regions

Recommended regions for Indonesia:

- `asia-southeast2` - Jakarta (Recommended)
- `asia-southeast1` - Singapore (Alternative)

## 📞 Support

For issues:

1. Check Cloud Run logs: `gcloud run services logs tail $SERVICE_NAME`
2. Check build logs: `gcloud builds list` and `gcloud builds log <BUILD_ID>`
3. Review Cloud Run documentation: https://cloud.google.com/run/docs

---

**Your setup is now Cloud Run ready! 🚀**
