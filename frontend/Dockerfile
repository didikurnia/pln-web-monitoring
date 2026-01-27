# Build stage
FROM node:18-alpine AS build

# Set working directory
WORKDIR /app

# Copy only package.json (ignore yarn.lock to avoid version conflicts)
COPY package.json ./

# Install dependencies from scratch  
RUN yarn install --network-timeout 100000 --ignore-engines

# Copy source files
COPY . .

# Build the application
RUN yarn build

# Production stage
FROM nginx:alpine

# Copy built files from build stage
COPY --from=build /app/build /usr/share/nginx/html

# Copy custom nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
