#!/bin/bash

echo "🔧 Fixing pnpm ENOENT error..."

# Function to install pnpm
install_pnpm() {
    if command -v npm >/dev/null 2>&1; then
        echo "📦 Installing pnpm using npm..."
        npm install -g pnpm
        
        if command -v pnpm >/dev/null 2>&1; then
            echo "✅ pnpm installed successfully!"
            return 0
        else
            echo "❌ pnpm installation failed via npm"
            return 1
        fi
    else
        echo "❌ npm not found. Please install Node.js first."
        return 1
    fi
}

# Function to install using curl
install_pnpm_curl() {
    if command -v curl >/dev/null 2>&1; then
        echo "📦 Installing pnpm using curl..."
        curl -fsSL https://get.pnpm.io/install.sh | sh -
        
        # Source the shell profile to get pnpm in PATH
        if [ -f "$HOME/.bashrc" ]; then
            source "$HOME/.bashrc"
        elif [ -f "$HOME/.zshrc" ]; then
            source "$HOME/.zshrc"
        fi
        
        if command -v pnpm >/dev/null 2>&1; then
            echo "✅ pnpm installed successfully!"
            return 0
        else
            echo "❌ pnpm installation failed via curl. You may need to restart your terminal."
            return 1
        fi
    else
        echo "❌ curl not found"
        return 1
    fi
}

# Check if pnpm is already available
if command -v pnpm >/dev/null 2>&1; then
    echo "✅ pnpm is already installed: $(pnpm --version)"
else
    echo "❌ pnpm not found, attempting to install..."
    
    # Try npm first, then curl
    if ! install_pnpm; then
        echo "🔄 Trying curl method..."
        if ! install_pnpm_curl; then
            echo ""
            echo "❌ All installation methods failed. Manual installation required:"
            echo ""
            echo "Option 1 - Using npm:"
            echo "  npm install -g pnpm"
            echo ""
            echo "Option 2 - Using curl:"
            echo "  curl -fsSL https://get.pnpm.io/install.sh | sh -"
            echo ""
            echo "Option 3 - Use npm instead of pnpm:"
            echo "  npm install"
            echo "  npm run db:generate"
            echo ""
            exit 1
        fi
    fi
fi

# Install project dependencies
echo "📦 Installing project dependencies..."
if pnpm install; then
    echo "✅ Dependencies installed successfully!"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Generate Prisma client
echo "🔧 Generating Prisma client..."
if pnpm db:generate; then
    echo "✅ Prisma client generated successfully!"
else
    echo "❌ Failed to generate Prisma client"
    exit 1
fi

echo ""
echo "🎉 Setup complete! You can now use:"
echo "  pnpm dev      # Start development server"
echo "  pnpm build    # Build the project"
echo "  pnpm test     # Run tests"