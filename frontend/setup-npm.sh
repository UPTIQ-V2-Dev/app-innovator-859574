#!/bin/bash

# Fix for pnpm ENOENT error - Setup script to use npm instead

echo "🔧 Fixing pnpm ENOENT error by switching to npm..."

# Remove pnpm lock file if it exists
if [ -f "pnpm-lock.yaml" ]; then
    echo "Removing pnpm-lock.yaml..."
    rm pnpm-lock.yaml
fi

# Install dependencies with npm
echo "Installing dependencies with npm..."
npm install

# Run build
echo "Building application..."
npm run build

echo "✅ Setup complete! Application built successfully with npm."