# Build stage
FROM node:18-alpine AS build

# Install build dependencies for node-gyp
RUN apk add --no-cache python3 make g++

# Set working directory
WORKDIR /app

# Copy package files from frontend directory
COPY frontend/package.json frontend/package-lock.json* ./

# Install dependencies using npm (more reliable cross-platform)
RUN npm ci --only=production || npm install --legacy-peer-deps

# Copy frontend source files
COPY frontend/ ./

# Build the application
ENV NODE_ENV=production
RUN npm run build

# Production stage - Cloud Run optimized
FROM nginx:alpine

# Install envsubst for environment variable substitution
RUN apk add --no-cache gettext

# Copy built files from build stage
COPY --from=build /app/build /usr/share/nginx/html

# Copy nginx template configuration
COPY nginx-cloud-run.conf /etc/nginx/templates/default.conf.template

# Copy startup script
COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

# Cloud Run sets PORT environment variable
# Expose this as default (Cloud Run will override)
EXPOSE 8080

# Use custom entrypoint to substitute PORT variable
ENTRYPOINT ["/docker-entrypoint.sh"]
CMD ["nginx", "-g", "daemon off;"]
