#!/bin/sh
# Docker entrypoint script for FlowDrop
# This script allows runtime environment variable injection into the built client

set -e

echo "Starting FlowDrop application..."

# If PUBLIC_API_BASE_URL is set, create a runtime config
if [ -n "$PUBLIC_API_BASE_URL" ]; then
    echo "Injecting runtime API configuration: $PUBLIC_API_BASE_URL"
    
    # Create a config.js file that will be loaded by the client
    cat > /app/build/client/config.js << EOF
window.__FLOWDROP_CONFIG__ = {
    apiBaseUrl: '${PUBLIC_API_BASE_URL}'
};
EOF
    
    # Inject the script tag into the HTML if it exists
    if [ -f "/app/build/client/index.html" ]; then
        sed -i '/<head>/a \    <script src="/config.js"></script>' /app/build/client/index.html
    fi
fi

# Execute the Node.js application
exec node build/index.js

