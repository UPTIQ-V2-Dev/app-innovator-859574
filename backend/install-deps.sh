#!/bin/bash

echo "Setting up backend dependencies..."

# Check if pnpm is available
if command -v pnpm &> /dev/null; then
    echo "✅ pnpm is available, using pnpm..."
    pnpm install
else
    echo "❌ pnpm not found, trying to install it..."
    
    # Check if npm is available
    if command -v npm &> /dev/null; then
        echo "📦 Installing pnpm globally using npm..."
        npm install -g pnpm
        
        if command -v pnpm &> /dev/null; then
            echo "✅ pnpm installed successfully, installing dependencies..."
            pnpm install
        else
            echo "❌ Failed to install pnpm, falling back to npm..."
            echo "📦 Installing dependencies with npm instead..."
            npm install
        fi
    else
        echo "❌ Neither pnpm nor npm are available. Please install Node.js first."
        exit 1
    fi
fi

echo "🔧 Generating Prisma client..."
if command -v pnpm &> /dev/null; then
    pnpm db:generate
else
    npm run db:generate
fi

echo "✅ Setup complete!"