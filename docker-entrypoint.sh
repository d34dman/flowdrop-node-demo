#!/bin/sh
# Docker entrypoint script for FlowDrop
# Runtime configuration is handled by hooks.server.ts via PUBLIC_API_BASE_URL environment variable

set -e

echo "Starting FlowDrop application..."

# Display runtime configuration if set
if [ -n "$PUBLIC_API_BASE_URL" ]; then
    echo "Injecting runtime API configuration: $PUBLIC_API_BASE_URL"
fi

# Execute the Node.js application
exec node build/index.js

