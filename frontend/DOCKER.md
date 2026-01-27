# Docker Setup for PLN Frontend

This directory contains Docker configuration for running the PLN Web Monitoring frontend application.

## 🐳 Quick Start

### Production Build (Recommended for deployment)

```bash
# From project root directory
docker-compose up frontend-prod -d
```

Access at: http://localhost:8080

### Development Build (With hot-reload)

```bash
# From project root directory
docker-compose --profile dev up frontend-dev
```

Access at: http://localhost:3000

## 📁 Docker Files

| File                 | Purpose                                      |
| -------------------- | -------------------------------------------- |
| `Dockerfile`         | Multi-stage production build (React → Nginx) |
| `Dockerfile.dev`     | Development build with hot-reload            |
| `nginx.conf`         | Nginx configuration for production           |
| `.dockerignore`      | Files excluded from Docker build             |
| `docker-compose.yml` | Orchestration file (in root)                 |

## 🔧 Common Commands

### Production Mode

```bash
# Build and start
docker-compose up frontend-prod -d

# View logs
docker-compose logs -f frontend-prod

# Stop container
docker-compose down

# Rebuild after code changes
docker-compose up frontend-prod --build -d
```

### Development Mode

```bash
# Start with hot-reload
docker-compose --profile dev up frontend-dev

# Stop (Ctrl+C or):
docker-compose --profile dev down
```

### Manual Docker Commands

```bash
# Build production image
cd frontend
docker build -t pln-frontend:prod .

# Run production container
docker run -d -p 8080:80 --name pln-frontend pln-frontend:prod

# Build development image
docker build -t pln-frontend:dev -f Dockerfile.dev .

# Run development container with volume mount
docker run -it -p 3000:3000 \
  -v $(pwd)/src:/app/src \
  -v $(pwd)/public:/app/public \
  -e CHOKIDAR_USEPOLLING=true \
  --name pln-frontend-dev pln-frontend:dev
```

## 🏗️ Architecture

### Production Build (Multi-stage)

1. **Build Stage**: Uses Node.js 18 Alpine to build React app
2. **Production Stage**: Uses Nginx Alpine to serve static files

### Development Build

- Uses Node.js 18 Alpine
- Mounts `src/` and `public/` directories for hot-reload
- Runs `yarn start` development server

## 🔍 Troubleshooting

### Port Already in Use

```bash
# Check what's using the port
netstat -ano | findstr :8080    # Windows
lsof -ti:8080                    # Linux/Mac

# Use different port
docker run -d -p 8081:80 --name pln-frontend pln-frontend:prod
```

### Rebuild After Changes

```bash
# Production
docker-compose up frontend-prod --build -d

# Development (usually auto-reloads)
docker-compose --profile dev up frontend-dev --build
```

### Clear Everything

```bash
# Stop and remove containers
docker-compose down

# Remove images
docker rmi pln-frontend:prod pln-frontend:dev

# Remove volumes (if any)
docker volume prune
```

### Hot Reload Not Working (Development)

If changes aren't being detected:

- Ensure volume mounts are correct
- Check `CHOKIDAR_USEPOLLING=true` is set
- Restart the container: `docker-compose --profile dev restart frontend-dev`

## 🚀 Deployment

For production deployment:

```bash
# Build production image
docker build -t pln-frontend:latest ./frontend

# Tag for registry
docker tag pln-frontend:latest registry.example.com/pln-frontend:latest

# Push to registry
docker push registry.example.com/pln-frontend:latest

# Deploy on server
docker run -d -p 80:80 --name pln-frontend registry.example.com/pln-frontend:latest
```

## 📝 Environment Variables

The `.env` file is copied during build. For production deployments, you can override:

```bash
docker run -d \
  -p 8080:80 \
  -e REACT_APP_BACKEND_URL=https://api.production.com \
  --name pln-frontend \
  pln-frontend:prod
```

> **Note**: Environment variables must be set at build time for React apps, not runtime.

## 🎯 Performance

The production build includes:

- ✅ Gzip compression
- ✅ Static asset caching (1 year)
- ✅ Security headers
- ✅ React Router support
- ✅ Optimized Nginx configuration

## 🔒 Security

The Nginx configuration includes:

- X-Frame-Options: SAMEORIGIN
- X-Content-Type-Options: nosniff
- X-XSS-Protection: 1; mode=block

For production, consider adding:

- HTTPS/TLS certificates
- Additional CSP headers
- Rate limiting
