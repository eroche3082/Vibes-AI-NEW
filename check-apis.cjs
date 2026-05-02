// Script to check API integrations status
const fs = require('fs');
require('dotenv').config();

// Load environment variables
const loadEnvVars = () => {
  try {
    const envFile = fs.readFileSync('.env', 'utf8');
    const envVars = envFile
      .split('\n')
      .filter(line => line.trim() && !line.startsWith('#'))
      .reduce((acc, line) => {
        const [key, value] = line.split('=');
        if (key && value) {
          acc[key.trim()] = value.trim();
        }
        return acc;
      }, {});
      
    // Set important variables in process.env
    Object.keys(envVars).forEach(key => {
      process.env[key] = process.env[key] || envVars[key];
    });
    
    console.log('Environment variables loaded');
  } catch (error) {
    console.error('Error loading .env file:', error.message);
  }
};

// Check the status of various APIs
const checkAPIStatus = () => {
  const apiStatus = [
    // Core APIs - Currently active in the application
    {
      name: 'Firebase Authentication',
      category: 'Authentication',
      status: 'Active',
      notes: 'Currently in simulation mode for development (client-side)',
      keyDependencies: ['VITE_FIREBASE_API_KEY', 'VITE_FIREBASE_APP_ID', 'VITE_FIREBASE_PROJECT_ID'],
      implementation: 'client/src/lib/firebase.ts'
    },
    {
      name: 'Google Gemini AI',
      category: 'AI/ML',
      status: 'Active',
      notes: 'Used for outfit design recommendations',
      keyDependencies: ['VITE_GEMINI_API_KEY'],
      implementation: 'client/src/lib/gemini.ts'
    },
    {
      name: 'MUX Video Streaming',
      category: 'Media',
      status: 'Active',
      notes: 'Used for video hosting and streaming',
      keyDependencies: ['MUX_ACCESS_TOKEN_ID', 'MUX_SECRET_KEY'],
      implementation: 'server/mux.ts, client/src/lib/mux.ts'
    },
    {
      name: 'PostgreSQL Database',
      category: 'Storage',
      status: 'Active',
      notes: 'Currently using in-memory storage in development',
      keyDependencies: ['DATABASE_URL', 'PGHOST', 'PGPORT', 'PGUSER', 'PGPASSWORD', 'PGDATABASE'],
      implementation: 'shared/schema.ts, server/storage.ts'
    },
    
    // APIs with credentials available but not fully implemented
    {
      name: 'Stripe Payments',
      category: 'Payments',
      status: 'Pending Integration',
      notes: 'API keys available but not implemented for ticket purchases',
      keyDependencies: ['STRIPE_SECRET_KEY', 'VITE_STRIPE_PUBLIC_KEY'],
      implementation: 'Not implemented yet'
    },
    {
      name: 'Amadeus Travel',
      category: 'Travel',
      status: 'Pending Integration',
      notes: 'API keys available but not implemented for travel recommendations',
      keyDependencies: ['AMADEUS_API_KEY', 'AMADEUS_API_SECRET'],
      implementation: 'Not implemented yet'
    },
    {
      name: 'Ticketmaster Events',
      category: 'Events',
      status: 'Pending Integration',
      notes: 'API key available but not implemented for event listings',
      keyDependencies: ['TICKETMASTER_API_KEY'],
      implementation: 'Not implemented yet'
    },
    {
      name: 'SeatGeek Events',
      category: 'Events',
      status: 'Pending Integration',
      notes: 'API key available but not implemented for event search',
      keyDependencies: ['SEATGEEK_API_KEY'],
      implementation: 'Not implemented yet'
    },
    {
      name: 'Anthropic Claude',
      category: 'AI/ML',
      status: 'Pending Integration',
      notes: 'API key available but not implemented',
      keyDependencies: ['ANTHROPIC_API_KEY', 'VITE_ANTHROPIC_API_KEY'],
      implementation: 'Not implemented yet'
    },
    {
      name: 'OpenAI',
      category: 'AI/ML',
      status: 'Pending Integration',
      notes: 'API key available but not implemented',
      keyDependencies: ['OPENAI_API_KEY'],
      implementation: 'Not implemented yet'
    },
    
    // Potential future integrations
    {
      name: 'Google Maps',
      category: 'Mapping',
      status: 'Future Integration',
      notes: 'API key available in SESSION_SECRET file',
      keyDependencies: ['GOOGLE_MAPS_API_KEY'],
      implementation: 'Not implemented yet'
    },
    {
      name: 'SendGrid Email',
      category: 'Communications',
      status: 'Future Integration',
      notes: 'API key available in SESSION_SECRET file',
      keyDependencies: ['SENDGRID_API_KEY'],
      implementation: 'Not implemented yet'
    }
  ];
  
  // Check environment variables for each API
  return apiStatus.map(api => {
    const missingKeys = api.keyDependencies.filter(key => !process.env[key]);
    if (missingKeys.length > 0) {
      return {
        ...api,
        status: api.status === 'Active' ? 'Error: Missing Keys' : 'Not Configured',
        notes: `${api.notes}\nMissing keys: ${missingKeys.join(', ')}`
      };
    }
    return api;
  });
};

// Display API status in table format
const displayAPIStatus = (apiStatus) => {
  console.log('\n===== API STATUS REPORT =====\n');
  
  // Group by category
  const categories = {};
  apiStatus.forEach(api => {
    if (!categories[api.category]) {
      categories[api.category] = [];
    }
    categories[api.category].push(api);
  });
  
  // Display APIs by category
  Object.keys(categories).forEach(category => {
    console.log(`\n== ${category} APIs ==`);
    categories[category].forEach(api => {
      console.log(`- ${api.name}: ${api.status}`);
      console.log(`  Notes: ${api.notes}`);
      console.log(`  Implementation: ${api.implementation}`);
    });
  });
  
  // Active vs Pending count
  const active = apiStatus.filter(api => api.status === 'Active').length;
  const pending = apiStatus.filter(api => api.status.includes('Pending')).length;
  const future = apiStatus.filter(api => api.status.includes('Future')).length;
  const errors = apiStatus.filter(api => api.status.includes('Error')).length;
  
  console.log('\n===== SUMMARY =====');
  console.log(`Active APIs: ${active}`);
  console.log(`Pending Integration: ${pending}`);
  console.log(`Future Integration: ${future}`);
  console.log(`Configuration Errors: ${errors}`);
  console.log('\n===========================\n');
};

// Main function
const main = () => {
  try {
    loadEnvVars();
    const apiStatus = checkAPIStatus();
    displayAPIStatus(apiStatus);
  } catch (error) {
    console.error('Error checking API status:', error);
  }
};

// Run the script
main();