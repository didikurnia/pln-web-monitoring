#!/bin/sh

# Set default PORT if not provided (for local testing)
export PORT=${PORT:-8080}

# Substitute environment variables in nginx config template
envsubst '${PORT}' < /etc/nginx/templates/default.conf.template > /etc/nginx/conf.d/default.conf

# Execute the CMD
exec "$@"
