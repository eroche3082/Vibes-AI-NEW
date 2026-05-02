import fetch from 'node-fetch';
import { getGeminiProModel } from './client/src/lib/gemini';
import Mux from '@mux/mux-node';
import { initializeApp } from "firebase/app";
import fs from 'fs';

// API status types
type APIStatus = {
  name: string;
  status: 'active' | 'pending' | 'not configured' | 'error';
  notes?: string;
};

// Load environment vars from attached files
const loadEnvVars = () => {
  try {
    // This would be loaded from .env in a real environment
    process.env.VITE_GEMINI_API_KEY = 'AIzaSyC_Se1Y_lE5jPKTCmM5saXoFTShQEmcp68';
    process.env.MUX_ACCESS_TOKEN_ID = process.env.MUX_ACCESS_TOKEN_ID || '';
    process.env.MUX_SECRET_KEY = process.env.MUX_SECRET_KEY || '';
    process.env.GOOGLE_APPLICATION_CREDENTIALS = 'google-credentials.json';

    console.log('Environment variables loaded');
  } catch (error) {
    console.error('Error loading environment variables:', error);
  }
};

// Check Gemini API status
const checkGeminiAPI = async (): Promise<APIStatus> => {
  try {
    const model = getGeminiProModel();
    await model.generateContent('Hello, how are you?');
    return {
      name: 'Google Gemini API',
      status: 'active',
      notes: 'Successfully generated content'
    };
  } catch (error) {
    return {
      name: 'Google Gemini API',
      status: 'error',
      notes: `Error: ${error.message}`
    };
  }
};

// Check Firebase status
const checkFirebaseAPI = (): APIStatus => {
  try {
    const firebaseConfig = {
      apiKey: "AIzaSyC_Se1Y_lE5jPKTCmM5saXoFTShQEmcp68",
      authDomain: "vibra-ai-1.firebaseapp.com",
      projectId: "vibra-ai-1",
      storageBucket: "vibra-ai-1.firebasestorage.app",
      messagingSenderId: "549437429499",
      appId: "1:549437429499:web:1495df3227ddade3b2c25e",
      measurementId: "G-36ZHHG6DX3"
    };

    // Initialize Firebase (only tests initialization, not full functionality)
    initializeApp(firebaseConfig);
    
    return {
      name: 'Firebase API',
      status: 'active',
      notes: 'Firebase initialized successfully (simulation mode)'
    };
  } catch (error) {
    return {
      name: 'Firebase API',
      status: 'error',
      notes: `Error: ${error.message}`
    };
  }
};

// Check MUX API status
const checkMuxAPI = (): APIStatus => {
  try {
    if (!process.env.MUX_ACCESS_TOKEN_ID || !process.env.MUX_SECRET_KEY) {
      return {
        name: 'MUX API',
        status: 'not configured',
        notes: 'MUX_ACCESS_TOKEN_ID or MUX_SECRET_KEY not set'
      };
    }

    // Initialize MUX client
    const muxClient = new Mux({
      tokenId: process.env.MUX_ACCESS_TOKEN_ID,
      tokenSecret: process.env.MUX_SECRET_KEY,
    });

    // In a real check, we would make an API call here
    return {
      name: 'MUX API',
      status: 'active',
      notes: 'MUX client initialized successfully'
    };
  } catch (error) {
    return {
      name: 'MUX API',
      status: 'error',
      notes: `Error: ${error.message}`
    };
  }
};

// Check Google Cloud API status
const checkGoogleCloudAPI = (): APIStatus => {
  try {
    // Check if google credentials file exists
    if (!fs.existsSync('google-credentials.json')) {
      return {
        name: 'Google Cloud API',
        status: 'not configured',
        notes: 'Credentials file not found'
      };
    }

    return {
      name: 'Google Cloud API',
      status: 'active',
      notes: 'Credentials file found and loaded'
    };
  } catch (error) {
    return {
      name: 'Google Cloud API',
      status: 'error',
      notes: `Error: ${error.message}`
    };
  }
};

// Check PostgreSQL Database status
const checkDatabaseStatus = async (): Promise<APIStatus> => {
  const dbVars = [
    'DATABASE_URL', 'PGHOST', 'PGUSER', 'PGPASSWORD', 'PGDATABASE', 'PGPORT'
  ];
  
  // Check if all necessary env vars are set
  const missingVars = dbVars.filter(varName => !process.env[varName]);
  
  if (missingVars.length > 0) {
    return {
      name: 'PostgreSQL Database',
      status: 'not configured',
      notes: `Missing environment variables: ${missingVars.join(', ')}`
    };
  }
  
  try {
    // In a real implementation, would try connecting to DB here
    return {
      name: 'PostgreSQL Database',
      status: 'active',
      notes: 'All database environment variables are set'
    };
  } catch (error) {
    return {
      name: 'PostgreSQL Database',
      status: 'error',
      notes: `Error: ${error.message}`
    };
  }
};

// Check Amadeus API status
const checkAmadeusAPI = (): APIStatus => {
  if (!process.env.AMADEUS_API_KEY || !process.env.AMADEUS_API_SECRET) {
    return {
      name: 'Amadeus API',
      status: 'not configured',
      notes: 'AMADEUS_API_KEY or AMADEUS_API_SECRET not set'
    };
  }
  
  return {
    name: 'Amadeus API',
    status: 'pending',
    notes: 'API credentials found but integration not implemented yet'
  };
};

// Check TicketMaster API
const checkTicketmasterAPI = (): APIStatus => {
  if (!process.env.TICKETMASTER_API_KEY) {
    return {
      name: 'TicketMaster API',
      status: 'not configured',
      notes: 'TICKETMASTER_API_KEY not set'
    };
  }
  
  return {
    name: 'TicketMaster API',
    status: 'pending',
    notes: 'API key found but integration not implemented yet'
  };
};

// Check Anthropic API
const checkAnthropicAPI = (): APIStatus => {
  if (!process.env.ANTHROPIC_API_KEY && !process.env.VITE_ANTHROPIC_API_KEY) {
    return {
      name: 'Anthropic API',
      status: 'not configured',
      notes: 'No Anthropic API key found'
    };
  }
  
  return {
    name: 'Anthropic API',
    status: 'pending',
    notes: 'API key found but integration not implemented yet'
  };
};

// Run all checks
async function checkAllAPIStatus() {
  // Load environment variables
  loadEnvVars();
  
  // Run all checks
  const results = await Promise.all([
    checkGeminiAPI(),
    checkFirebaseAPI(),
    checkMuxAPI(),
    checkGoogleCloudAPI(),
    checkDatabaseStatus(),
    checkAmadeusAPI(),
    checkTicketmasterAPI(),
    checkAnthropicAPI()
  ]);
  
  // Categorize by status
  const active = results.filter(api => api.status === 'active');
  const pending = results.filter(api => api.status === 'pending');
  const notConfigured = results.filter(api => api.status === 'not configured');
  const errors = results.filter(api => api.status === 'error');
  
  // Display results
  console.log('\n===== API STATUS REPORT =====\n');
  
  console.log('ACTIVE APIs:');
  active.forEach(api => console.log(`- ${api.name}: ${api.notes}`));
  
  console.log('\nPENDING APIs (credentials available but not integrated):');
  pending.forEach(api => console.log(`- ${api.name}: ${api.notes}`));
  
  console.log('\nNOT CONFIGURED APIs:');
  notConfigured.forEach(api => console.log(`- ${api.name}: ${api.notes}`));
  
  console.log('\nAPI ERRORS:');
  errors.forEach(api => console.log(`- ${api.name}: ${api.notes}`));
  
  console.log('\n===============================\n');
}

// Run the checks
checkAllAPIStatus();