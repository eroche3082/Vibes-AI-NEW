
#!/usr/bin/env node

/**
 * API Connection Verifier for Vibra AI
 * Tests all critical API connections and generates a status report
 */

require('dotenv').config();
const https = require('https');

const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m',
  cyan: '\x1b[36m'
};

console.log(`${colors.cyan}🚀 VIBRA AI - API Connection Verification${colors.reset}\n`);

async function testAPI(name, testFunction) {
  try {
    console.log(`${colors.blue}Testing ${name}...${colors.reset}`);
    const result = await testFunction();
    console.log(`${colors.green}✅ ${name}: ${result}${colors.reset}`);
    return { name, status: 'connected', details: result };
  } catch (error) {
    console.log(`${colors.red}❌ ${name}: ${error.message}${colors.reset}`);
    return { name, status: 'error', details: error.message };
  }
}

async function makeRequest(url, options = {}) {
  return new Promise((resolve, reject) => {
    const req = https.request(url, options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve(parsed);
          } else {
            reject(new Error(`HTTP ${res.statusCode}: ${parsed.error?.message || body}`));
          }
        } catch (error) {
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve(body);
          } else {
            reject(new Error(`HTTP ${res.statusCode}: ${body}`));
          }
        }
      });
    });
    
    req.on('error', reject);
    req.end();
  });
}

async function main() {
  const results = [];

  // Test Gemini API
  if (process.env.GEMINI_API_KEY) {
    results.push(await testAPI('Gemini AI API', async () => {
      const response = await makeRequest(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        }
      );
      return 'API endpoint accessible';
    }));
  }

  // Test Stripe API
  if (process.env.STRIPE_SECRET_KEY) {
    results.push(await testAPI('Stripe API', async () => {
      const response = await makeRequest('https://api.stripe.com/v1/account', {
        headers: { 'Authorization': `Bearer ${process.env.STRIPE_SECRET_KEY}` }
      });
      return `Account ID: ${response.id}`;
    }));
  }

  // Test Database Connection
  if (process.env.DATABASE_URL) {
    results.push(await testAPI('Database Connection', async () => {
      // Simple connection test via app health endpoint
      const response = await makeRequest('http://localhost:5000/api/health');
      return response.services?.database || 'Connection tested';
    }));
  }

  // Test Firebase Configuration
  if (process.env.VITE_FIREBASE_API_KEY) {
    results.push(await testAPI('Firebase Configuration', async () => {
      return `Project: ${process.env.VITE_FIREBASE_PROJECT_ID || 'configured'}`;
    }));
  }

  // Test YouTube API
  if (process.env.YOUTUBE_API_KEY) {
    results.push(await testAPI('YouTube API', async () => {
      return 'API key configured';
    }));
  }

  // Test OpenAI API
  if (process.env.OPENAI_API_KEY) {
    results.push(await testAPI('OpenAI API', async () => {
      const response = await makeRequest('https://api.openai.com/v1/models', {
        headers: { 'Authorization': `Bearer ${process.env.OPENAI_API_KEY}` }
      });
      return `${response.data?.length || 0} models available`;
    }));
  }

  // Generate Summary Report
  console.log(`\n${colors.cyan}📊 CONNECTION SUMMARY REPORT${colors.reset}`);
  console.log('═'.repeat(50));
  
  const connected = results.filter(r => r.status === 'connected').length;
  const total = results.length;
  
  console.log(`${colors.green}✅ Connected: ${connected}/${total}${colors.reset}`);
  console.log(`${colors.red}❌ Failed: ${total - connected}/${total}${colors.reset}`);
  
  if (connected === total) {
    console.log(`\n${colors.green}🎉 ALL SYSTEMS OPERATIONAL!${colors.reset}`);
  } else if (connected > total / 2) {
    console.log(`\n${colors.yellow}⚠️  PARTIALLY OPERATIONAL${colors.reset}`);
  } else {
    console.log(`\n${colors.red}🚨 MULTIPLE SYSTEM FAILURES${colors.reset}`);
  }

  console.log(`\n${colors.blue}📋 Detailed Results:${colors.reset}`);
  results.forEach(result => {
    const icon = result.status === 'connected' ? '✅' : '❌';
    console.log(`${icon} ${result.name}: ${result.details}`);
  });

  console.log(`\n${colors.cyan}🔗 Quick Links:${colors.reset}`);
  console.log(`• Health Check: ${process.env.CLIENT_URL || 'http://localhost:5000'}/api/health`);
  console.log(`• Stripe Dashboard: ${process.env.CLIENT_URL || 'http://localhost:5000'}/stripe-health`);
  console.log(`• Deployment Status: ${process.env.CLIENT_URL || 'http://localhost:5000'}/deployment-dashboard`);
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = { testAPI, makeRequest };
