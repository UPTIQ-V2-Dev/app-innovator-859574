#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🔧 Fixing pnpm ENOENT error...\n');

try {
    // Check if pnpm is available
    try {
        execSync('pnpm --version', { stdio: 'pipe' });
        console.log('✅ pnpm is already available');
        
        // Install dependencies and build
        console.log('📦 Installing dependencies...');
        execSync('pnpm install', { stdio: 'inherit' });
        
        console.log('🏗️  Building project...');
        execSync('pnpm build', { stdio: 'inherit' });
        
    } catch (error) {
        console.log('❌ pnpm not found, switching to npm...\n');
        
        // Remove pnpm-lock.yaml if it exists
        const pnpmLockPath = path.join(__dirname, 'pnpm-lock.yaml');
        if (fs.existsSync(pnpmLockPath)) {
            console.log('🗑️  Removing pnpm-lock.yaml...');
            fs.unlinkSync(pnpmLockPath);
        }
        
        // Install dependencies with npm
        console.log('📦 Installing dependencies with npm...');
        execSync('npm install', { stdio: 'inherit' });
        
        // Build with npm
        console.log('🏗️  Building project with npm...');
        execSync('npm run build', { stdio: 'inherit' });
    }
    
    console.log('\n✅ Project built successfully!');
    
} catch (error) {
    console.error('❌ Build failed:', error.message);
    process.exit(1);
}