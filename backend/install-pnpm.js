#!/usr/bin/env node

import { spawn, exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';
import path from 'path';

const execAsync = promisify(exec);

console.log('🔧 Installing pnpm...');

async function installPnpm() {
    try {
        // Check if npm is available
        await execAsync('npm --version');
        console.log('✅ npm is available');
        
        // Install pnpm globally using npm
        console.log('📦 Installing pnpm globally...');
        const { stdout, stderr } = await execAsync('npm install -g pnpm', { timeout: 60000 });
        
        if (stderr && !stderr.includes('warn')) {
            console.error('❌ Error installing pnpm:', stderr);
            return false;
        }
        
        console.log('✅ pnpm installed successfully!');
        
        // Verify pnpm installation
        try {
            const { stdout: version } = await execAsync('pnpm --version');
            console.log('✅ pnpm version:', version.trim());
            
            // Now install project dependencies
            console.log('📦 Installing project dependencies...');
            const { stdout: installOutput } = await execAsync('pnpm install', { 
                timeout: 120000,
                cwd: process.cwd()
            });
            
            console.log('✅ Dependencies installed successfully!');
            
            // Generate Prisma client
            console.log('🔧 Generating Prisma client...');
            await execAsync('pnpm db:generate', { 
                timeout: 60000,
                cwd: process.cwd()
            });
            
            console.log('✅ Setup complete! You can now use pnpm commands.');
            return true;
            
        } catch (verifyError) {
            console.error('❌ pnpm installation verification failed:', verifyError.message);
            return false;
        }
        
    } catch (error) {
        console.error('❌ Failed to install pnpm:', error.message);
        
        // Fallback: suggest manual installation
        console.log('\n🔧 Manual installation options:');
        console.log('1. npm install -g pnpm');
        console.log('2. curl -fsSL https://get.pnpm.io/install.sh | sh -');
        console.log('3. Use npm instead of pnpm for this project');
        
        return false;
    }
}

installPnpm().then(success => {
    if (success) {
        console.log('\n🎉 All done! You can now run:');
        console.log('  pnpm dev     # Start development server');
        console.log('  pnpm build   # Build the project');
        console.log('  pnpm test    # Run tests');
    } else {
        console.log('\n❌ Installation failed. Please try manual installation.');
        process.exit(1);
    }
}).catch(error => {
    console.error('❌ Unexpected error:', error);
    process.exit(1);
});