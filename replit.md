# VIBES AI - Music Festival Companion Platform

## Project Overview
VIBES AI is an advanced AI-powered music festival companion platform that creates immersive, personalized, and interactive festival experiences through cutting-edge technology.

## Recent Changes

### 📅 Latest Update: Firebase AI Logic Implementation (Today)
- ✅ **Firebase AI Logic Implemented:** Complete implementation according to official documentation
- ✅ **SDK Migration:** Migrated from `@google/generative-ai` to `firebase/vertexai`
- ✅ **Models Configured:** Gemini 1.5 Pro and Flash with safety settings
- ✅ **Test Page Created:** `/firebase-ai-test` for verification
- ✅ **Documentation Added:** Comprehensive implementation docs

## Project Architecture

### Core Technologies
- **Frontend:** React.js with TypeScript
- **Backend:** Express.js with Node.js
- **Database:** PostgreSQL with Drizzle ORM
- **AI Integration:** Firebase AI Logic (Vertex AI)
- **Authentication:** Firebase Auth
- **Styling:** Tailwind CSS + shadcn/ui
- **Routing:** Wouter

### Firebase AI Logic Implementation
- **Status:** ✅ COMPLETED
- **SDK:** `firebase/vertexai` v11.6.1
- **Models:** Gemini 1.5 Pro, Gemini 1.5 Flash
- **Safety:** Full safety settings configured
- **Features:** Content generation, streaming, chat sessions, safety analysis

### Key Files Structure
```
client/src/lib/
├── firebase.ts              # Main Firebase configuration + AI Logic
├── firebase-ai-logic.ts     # Utility functions and demos
├── gemini.ts               # Adapted for Firebase AI Logic
└── queryClient.ts          # React Query setup

client/src/pages/
├── FirebaseAITest.tsx      # Test page for Firebase AI Logic
└── [other pages...]

server/
├── index.ts               # Express server
├── storage.ts             # Database operations
└── routes.ts              # API routes
```

## API Integrations

### Active APIs
| Service | Status | Implementation | Purpose |
|---------|---------|----------------|---------|
| **Firebase AI Logic** | ✅ Active | `firebase/vertexai` | Gemini AI models |
| **Firebase Auth** | ✅ Active | `firebase/auth` | User authentication |
| **PostgreSQL** | ✅ Active | Drizzle ORM | Data persistence |
| **Stripe** | ✅ Active | `stripe` | Payment processing |
| **MUX** | ✅ Active | `@mux/mux-node` | Video streaming |

### Environment Variables
```env
# Firebase
VITE_FIREBASE_API_KEY=AIzaSyC_Se1Y_lE5jPKTCmM5saXoFTShQEmcp68
VITE_FIREBASE_PROJECT_ID=vibra-ai-1
VITE_FIREBASE_APP_ID=1:549437429499:web:1495df3227ddade3b2c25e

# Database
DATABASE_URL=[configured]

# Other APIs
STRIPE_SECRET_KEY=[required]
MUX_TOKEN_ID=[required]
MUX_TOKEN_SECRET=[required]
```

## User Preferences

### Development Style
- Use modern React patterns with hooks
- Prefer TypeScript for type safety
- Follow Firebase AI Logic best practices
- Implement comprehensive error handling
- Create detailed documentation

### Communication Style
- Provide clear, technical explanations
- Include implementation details
- Document all major changes
- Verify implementations work correctly

## Current Features

### AI Capabilities
- ✅ Content generation with Gemini models
- ✅ Streaming responses
- ✅ Chat sessions with context
- ✅ Safety analysis and filtering
- ✅ Multiple candidate generation

### Festival Features
- ✅ Festival discovery and details
- ✅ Outfit generation recommendations
- ✅ Weather integration
- ✅ AR/VR experiences
- ✅ Video content management

### User Management
- ✅ Firebase authentication
- ✅ User profiles and preferences
- ✅ Subscription management (Stripe)
- ✅ Admin panel

## Testing and Verification

### Firebase AI Logic Test Page
- **URL:** `/firebase-ai-test`
- **Features:** Real-time testing of all AI functions
- **Status:** ✅ Operational
- **Purpose:** Verify implementation compliance

### System Status
- **Server:** Running on port 5000
- **Database:** Connected and operational
- **AI Models:** Successfully initialized
- **Authentication:** Configured and working

## Development Workflow

### Local Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run db:push      # Push database schema changes
```

### Project Structure
- **client/**: React frontend application
- **server/**: Express backend server
- **shared/**: Shared types and schemas
- **attached_assets/**: Static assets and resources

## Next Steps
- Continue expanding AI features
- Enhance festival discovery capabilities
- Implement more personalization features
- Add real-time notifications
- Expand AR/VR functionality

---
*Last updated: Today - Firebase AI Logic implementation completed*