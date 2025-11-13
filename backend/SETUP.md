# 🔧 Fix: pnpm ENOENT Error

The error "spawn pnpm ENOENT" occurs because pnpm is not installed on your system.

## 🚀 Quick Fix Options (Choose One):

### ⚡ Option 1: Automated Setup (Recommended)

```bash
# Run the automated installer
npm run setup

# OR use the shell script
chmod +x install-pnpm.sh
./install-pnpm.sh
```

### 📦 Option 2: Manual pnpm Installation

```bash
# Using npm (most common)
npm install -g pnpm

# Verify installation
pnpm --version

# Install project dependencies
pnpm install
pnpm db:generate
```

### 💻 Option 3: Alternative Installation Methods

```bash
# Using curl (macOS/Linux)
curl -fsSL https://get.pnpm.io/install.sh | sh -

# Using Homebrew (macOS)
brew install pnpm

# Using winget (Windows)
winget install pnpm
```

### Option 3: Use npm instead

If you can't install pnpm, the package.json has been updated to work with npm:

```bash
# Install dependencies
npm install

# Generate Prisma client
npm run db:generate

# Run type checking
npm run typecheck

# Start development server
npm run dev
```

## After Setup

Once dependencies are installed, you can use these commands:

```bash
# Development (with database setup)
npm run dev

# Type checking
npm run typecheck

# Linting
npm run eslint

# Code formatting
npm run prettier

# Testing
npm test
```

## Database Setup

The project uses Prisma with a database. Make sure to:

1. Set up your database connection in `.env` file
2. Run `npm run db:push` to sync the database schema
3. Run `npm run db:seed` to seed initial data (optional)

## Troubleshooting

- If you still get pnpm errors, ensure you've restarted your terminal after installing pnpm
- Check that Node.js is installed: `node --version`
- Check that pnpm is in your PATH: `which pnpm`