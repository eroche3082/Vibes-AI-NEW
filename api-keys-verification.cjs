// API Keys Verification Script
const dotenv = require('dotenv');
const fetch = require('node-fetch');

dotenv.config();

// Color codes for console output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  magenta: '\x1b[35m',
};

async function testGeminiAPI() {
  console.log(`${colors.cyan}Testing Gemini API...${colors.reset}`);
  const apiKey = process.env.GEMINI_API_KEY || process.env.VERTEX_AI_API_KEY || process.env.GOOGLE_API_KEY;
  
  if (!apiKey) {
    console.log(`${colors.red}No Gemini API key found in environment variables${colors.reset}`);
    return false;
  }
  
  try {
    const model = 'gemini-1.5-pro';
    const url = `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${apiKey}`;
    console.log(`Attempting to generate content with ${model} via Gemini API...`);
    console.log(`API Key: ${apiKey.substring(0, 8)}...`);
    
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: "Hello, can you confirm the API connection is working?" }] }],
        generationConfig: {
          temperature: 0.2,
          topP: 0.8,
          topK: 40,
          maxOutputTokens: 200,
        },
      }),
    });
    
    const data = await response.json();
    
    if (response.ok && data.candidates && data.candidates.length > 0) {
      console.log(`${colors.green}✅ Gemini API connection successful${colors.reset}`);
      return true;
    } else {
      console.log(`${colors.red}❌ Gemini API connection failed: ${JSON.stringify(data)}${colors.reset}`);
      return false;
    }
  } catch (error) {
    console.log(`${colors.red}❌ Gemini API connection error: ${error.message}${colors.reset}`);
    return false;
  }
}

async function testVertexAI() {
  console.log(`${colors.cyan}Testing Vertex AI...${colors.reset}`);
  const apiKey = process.env.VERTEX_AI_API_KEY;
  const projectId = process.env.VERTEX_AI_PROJECT_ID;
  const location = process.env.VERTEX_AI_REGION || 'us-central1';
  
  if (!apiKey || !projectId) {
    console.log(`${colors.red}Missing Vertex AI configuration${colors.reset}`);
    return false;
  }
  
  try {
    // Using REST API to test connection
    const url = `https://${location}-aiplatform.googleapis.com/v1/projects/${projectId}/locations/${location}/publishers/google/models/gemini-1.5-pro:predict?key=${apiKey}`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        instances: [{ prompt: "Hello, can you confirm the API connection is working?" }],
        parameters: {
          temperature: 0.2,
          maxOutputTokens: 200,
          topK: 40,
          topP: 0.8,
        },
      }),
    });
    
    const data = await response.json();
    
    if (response.ok) {
      console.log(`${colors.green}✅ Vertex AI connection successful${colors.reset}`);
      return true;
    } else {
      console.log(`${colors.red}❌ Vertex AI connection failed: ${JSON.stringify(data)}${colors.reset}`);
      return false;
    }
  } catch (error) {
    console.log(`${colors.red}❌ Vertex AI connection error: ${error.message}${colors.reset}`);
    return false;
  }
}

async function testOpenAI() {
  console.log(`${colors.cyan}Testing OpenAI API...${colors.reset}`);
  const apiKey = process.env.OPENAI_API_KEY;
  
  if (!apiKey) {
    console.log(`${colors.red}No OpenAI API key found${colors.reset}`);
    return false;
  }
  
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: 'Hello, confirm the API connection is working' }],
        max_tokens: 50
      })
    });
    
    const data = await response.json();
    
    if (response.ok && data.choices && data.choices.length > 0) {
      console.log(`${colors.green}✅ OpenAI API connection successful${colors.reset}`);
      return true;
    } else {
      console.log(`${colors.red}❌ OpenAI API connection failed: ${JSON.stringify(data)}${colors.reset}`);
      return false;
    }
  } catch (error) {
    console.log(`${colors.red}❌ OpenAI API connection error: ${error.message}${colors.reset}`);
    return false;
  }
}

async function testAnthropicAPI() {
  console.log(`${colors.cyan}Testing Anthropic API...${colors.reset}`);
  const apiKey = process.env.ANTHROPIC_API_KEY || process.env.VITE_ANTHROPIC_API_KEY;
  
  if (!apiKey) {
    console.log(`${colors.red}No Anthropic API key found${colors.reset}`);
    return false;
  }
  
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-sonnet-20240229',
        max_tokens: 50,
        messages: [{ role: 'user', content: 'Hello, confirm the API connection is working' }]
      })
    });
    
    const data = await response.json();
    
    if (response.ok && data.content) {
      console.log(`${colors.green}✅ Anthropic API connection successful${colors.reset}`);
      return true;
    } else {
      console.log(`${colors.red}❌ Anthropic API connection failed: ${JSON.stringify(data)}${colors.reset}`);
      return false;
    }
  } catch (error) {
    console.log(`${colors.red}❌ Anthropic API connection error: ${error.message}${colors.reset}`);
    return false;
  }
}

async function testElevenLabsAPI() {
  console.log(`${colors.cyan}Testing ElevenLabs API...${colors.reset}`);
  const apiKey = process.env.ELEVEN_LABS_API_KEY;
  
  if (!apiKey) {
    console.log(`${colors.red}No ElevenLabs API key found${colors.reset}`);
    return false;
  }
  
  try {
    const response = await fetch('https://api.elevenlabs.io/v1/voices', {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'xi-api-key': apiKey
      }
    });
    
    const data = await response.json();
    
    if (response.ok && data.voices) {
      console.log(`${colors.green}✅ ElevenLabs API connection successful${colors.reset}`);
      return true;
    } else {
      console.log(`${colors.red}❌ ElevenLabs API connection failed: ${JSON.stringify(data)}${colors.reset}`);
      return false;
    }
  } catch (error) {
    console.log(`${colors.red}❌ ElevenLabs API connection error: ${error.message}${colors.reset}`);
    return false;
  }
}

async function testStripeAPI() {
  console.log(`${colors.cyan}Testing Stripe API...${colors.reset}`);
  const apiKey = process.env.STRIPE_SECRET_KEY;
  
  if (!apiKey) {
    console.log(`${colors.red}No Stripe API key found${colors.reset}`);
    return false;
  }
  
  try {
    const response = await fetch('https://api.stripe.com/v1/balance', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`
      }
    });
    
    const data = await response.json();
    
    if (response.ok && data.available) {
      console.log(`${colors.green}✅ Stripe API connection successful${colors.reset}`);
      return true;
    } else {
      console.log(`${colors.red}❌ Stripe API connection failed: ${JSON.stringify(data)}${colors.reset}`);
      return false;
    }
  } catch (error) {
    console.log(`${colors.red}❌ Stripe API connection error: ${error.message}${colors.reset}`);
    return false;
  }
}

async function testTicketmasterAPI() {
  console.log(`${colors.cyan}Testing Ticketmaster API...${colors.reset}`);
  const apiKey = process.env.TICKETMASTER_API_KEY;
  
  if (!apiKey) {
    console.log(`${colors.red}No Ticketmaster API key found${colors.reset}`);
    return false;
  }
  
  try {
    const response = await fetch(`https://app.ticketmaster.com/discovery/v2/events.json?apikey=${apiKey}&size=1`);
    const data = await response.json();
    
    if (response.ok && data._embedded && data._embedded.events) {
      console.log(`${colors.green}✅ Ticketmaster API connection successful${colors.reset}`);
      return true;
    } else {
      console.log(`${colors.red}❌ Ticketmaster API connection failed: ${JSON.stringify(data)}${colors.reset}`);
      return false;
    }
  } catch (error) {
    console.log(`${colors.red}❌ Ticketmaster API connection error: ${error.message}${colors.reset}`);
    return false;
  }
}

async function testAmadeusAPI() {
  console.log(`${colors.cyan}Testing Amadeus API...${colors.reset}`);
  const apiKey = process.env.AMADEUS_API_KEY;
  const apiSecret = process.env.AMADEUS_API_SECRET;
  
  if (!apiKey || !apiSecret) {
    console.log(`${colors.red}Missing Amadeus API credentials${colors.reset}`);
    return false;
  }
  
  try {
    // First get OAuth token
    const tokenResponse = await fetch('https://test.api.amadeus.com/v1/security/oauth2/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: `grant_type=client_credentials&client_id=${apiKey}&client_secret=${apiSecret}`
    });
    
    const tokenData = await tokenResponse.json();
    
    if (!tokenResponse.ok || !tokenData.access_token) {
      console.log(`${colors.red}❌ Amadeus API authentication failed: ${JSON.stringify(tokenData)}${colors.reset}`);
      return false;
    }
    
    // Test a simple API call
    const response = await fetch('https://test.api.amadeus.com/v1/reference-data/locations/cities?keyword=PAR', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${tokenData.access_token}`
      }
    });
    
    const data = await response.json();
    
    if (response.ok && data.data) {
      console.log(`${colors.green}✅ Amadeus API connection successful${colors.reset}`);
      return true;
    } else {
      console.log(`${colors.red}❌ Amadeus API connection failed: ${JSON.stringify(data)}${colors.reset}`);
      return false;
    }
  } catch (error) {
    console.log(`${colors.red}❌ Amadeus API connection error: ${error.message}${colors.reset}`);
    return false;
  }
}

async function testFirebaseConfig() {
  console.log(`${colors.cyan}Testing Firebase configuration...${colors.reset}`);
  const apiKey = process.env.VITE_FIREBASE_API_KEY;
  const projectId = process.env.VITE_FIREBASE_PROJECT_ID;
  const appId = process.env.VITE_FIREBASE_APP_ID;
  
  if (!apiKey || !projectId || !appId) {
    console.log(`${colors.red}Missing Firebase configuration${colors.reset}`);
    return false;
  }
  
  console.log(`${colors.green}✅ Firebase configuration present (Note: Full validation requires client-side testing)${colors.reset}`);
  return true;
}

async function testDatabaseConnection() {
  console.log(`${colors.cyan}Testing Database connection...${colors.reset}`);
  
  // Check if the database environment variables are set
  const dbUrl = process.env.DATABASE_URL;
  const pgHost = process.env.PGHOST;
  const pgUser = process.env.PGUSER;
  const pgDatabase = process.env.PGDATABASE;
  const pgPassword = process.env.PGPASSWORD;
  const pgPort = process.env.PGPORT;
  
  if (!dbUrl || !pgHost || !pgUser || !pgDatabase || !pgPassword || !pgPort) {
    console.log(`${colors.red}Missing database configuration${colors.reset}`);
    return false;
  }
  
  try {
    // For PostgreSQL verification (we're not actually connecting, just checking env vars are present)
    console.log(`${colors.green}✅ Database configuration present${colors.reset}`);
    return true;
  } catch (error) {
    console.log(`${colors.red}❌ Database validation error: ${error.message}${colors.reset}`);
    return false;
  }
}

async function testMuxAPI() {
  console.log(`${colors.cyan}Testing MUX API...${colors.reset}`);
  const accessTokenId = process.env.MUX_ACCESS_TOKEN_ID;
  const secretKey = process.env.MUX_SECRET_KEY;
  
  if (!accessTokenId || !secretKey) {
    console.log(`${colors.red}Missing MUX API credentials${colors.reset}`);
    return false;
  }
  
  try {
    // Basic auth with MUX credentials
    const authString = Buffer.from(`${accessTokenId}:${secretKey}`).toString('base64');
    
    const response = await fetch('https://api.mux.com/video/v1/assets', {
      method: 'GET',
      headers: {
        'Authorization': `Basic ${authString}`
      }
    });
    
    const data = await response.json();
    
    if (response.ok && data.data) {
      console.log(`${colors.green}✅ MUX API connection successful${colors.reset}`);
      return true;
    } else {
      console.log(`${colors.red}❌ MUX API connection failed: ${JSON.stringify(data)}${colors.reset}`);
      return false;
    }
  } catch (error) {
    console.log(`${colors.red}❌ MUX API connection error: ${error.message}${colors.reset}`);
    return false;
  }
}

async function main() {
  console.log(`${colors.magenta}===== VIBRA AI API KEYS VERIFICATION =====${colors.reset}`);
  console.log(`${colors.yellow}Datetime: ${new Date().toISOString()}${colors.reset}`);
  
  // Container for our results
  const results = {
    gemini: false,
    vertexAI: false,
    openai: false,
    anthropic: false,
    elevenLabs: false,
    stripe: false,
    ticketmaster: false,
    amadeus: false,
    firebase: false,
    database: false,
    mux: false
  };
  
  try {
    // Test all APIs and save results
    results.gemini = await testGeminiAPI();
    results.vertexAI = await testVertexAI();
    results.openai = await testOpenAI();
    results.anthropic = await testAnthropicAPI();
    results.elevenLabs = await testElevenLabsAPI();
    results.stripe = await testStripeAPI();
    results.ticketmaster = await testTicketmasterAPI();
    results.amadeus = await testAmadeusAPI();
    results.firebase = await testFirebaseConfig();
    results.database = await testDatabaseConnection();
    results.mux = await testMuxAPI();
    
    // Summary
    console.log('\n');
    console.log(`${colors.magenta}===== VERIFICATION SUMMARY =====${colors.reset}`);
    for (const [api, success] of Object.entries(results)) {
      console.log(`${success ? colors.green + '✅' : colors.red + '❌'} ${api}: ${success ? 'ACTIVE' : 'INACTIVE'}${colors.reset}`);
    }
    
    const successCount = Object.values(results).filter(v => v).length;
    const totalCount = Object.values(results).length;
    const successRate = (successCount / totalCount) * 100;
    
    console.log('\n');
    console.log(`${colors.magenta}===== OVERALL RESULTS =====${colors.reset}`);
    console.log(`${colors.cyan}APIs Verified: ${totalCount}${colors.reset}`);
    console.log(`${colors.green}APIs Active: ${successCount}${colors.reset}`);
    console.log(`${colors.red}APIs Inactive: ${totalCount - successCount}${colors.reset}`);
    console.log(`${colors.yellow}Success Rate: ${successRate.toFixed(2)}%${colors.reset}`);
    
  } catch (error) {
    console.error(`${colors.red}Error in verification process: ${error.message}${colors.reset}`);
  }
}

// Run main function
main().catch(error => {
  console.error(`${colors.red}Unhandled error: ${error.message}${colors.reset}`);
});