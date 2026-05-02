
#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting Vibra AI Production Deployment...\n');

// Check environment variables
const requiredEnvs = [
  'GEMINI_API_KEY',
  'VERTEX_AI_API_KEY', 
  'FIREBASE_API_KEY',
  'STRIPE_SECRET_KEY',
  'DATABASE_URL'
];

const missingEnvs = requiredEnvs.filter(env => !process.env[env]);
if (missingEnvs.length > 0) {
  console.error('❌ Missing required environment variables:');
  missingEnvs.forEach(env => console.error(`   - ${env}`));
  process.exit(1);
}

console.log('✅ Environment variables validated');

// Install dependencies
console.log('📦 Installing dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencies installed');
} catch (error) {
  console.error('❌ Failed to install dependencies');
  process.exit(1);
}

// Build client
console.log('🏗️  Building client application...');
try {
  execSync('cd client && npm run build', { stdio: 'inherit' });
  console.log('✅ Client built successfully');
} catch (error) {
  console.error('❌ Failed to build client');
  process.exit(1);
}

// Run deployment audit
console.log('🔍 Running deployment audit...');
try {
  execSync('node -e "console.log(\'Deployment audit will run via API after server starts\')"');
  console.log('✅ Deployment audit prepared');
} catch (error) {
  console.error('⚠️  Deployment audit setup warning');
}

// Start production server
console.log('🚀 Starting production server...');
try {
  console.log('Server will start on port 5000');
  console.log('Visit https://your-repl-name.username.repl.co/deployment-dashboard for full audit results');
  console.log('\n🎉 Deployment Complete! Starting server...\n');
  execSync('npm run start', { stdio: 'inherit' });
} catch (error) {
  console.error('❌ Failed to start production server');
  process.exit(1);
}
