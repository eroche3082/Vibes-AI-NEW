import { initializeApp } from "firebase/app";
import { getAuth, signInWithRedirect, GoogleAuthProvider, signOut, onAuthStateChanged, type User } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getVertexAI, getGenerativeModel, HarmCategory, HarmBlockThreshold } from "firebase/vertexai";

// Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBLlYqbL2wgiy0gLKUp6IDAuvUiv0WXU3g",
  authDomain: `${import.meta.env.VITE_FIREBASE_PROJECT_ID || "sb-vibes-ai"}.firebaseapp.com`,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "sb-vibes-ai",
  storageBucket: `${import.meta.env.VITE_FIREBASE_PROJECT_ID || "sb-vibes-ai"}.firebasestorage.app`,
  messagingSenderId: "853360841778",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:853360841778:web:4b485d9fec59e2b511182b",
  measurementId: "G-VN2E1KYTDG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
let analytics: any = null;

// Initialize analytics only in browser environment
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

// Initialize Firebase AI Logic (Vertex AI)
const vertexAI = getVertexAI(app);

// Safety settings to prevent harmful content
const safetySettings = [
  {
    category: HarmCategory.HARM_CATEGORY_HARASSMENT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, 
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
];

// Google Auth Provider
const googleProvider = new GoogleAuthProvider();

// Sign in with Google
export const signInWithGoogle = async () => {
  try {
    return await signInWithRedirect(auth, googleProvider);
  } catch (error) {
    console.error("Error during Google sign in:", error);
    throw error;
  }
};

// Handle redirect result
export const handleAuthRedirect = async () => {
  try {
    // This will be handled internally by Firebase
    return true;
  } catch (error) {
    console.error("Error handling redirect:", error);
    return false;
  }
};

// Sign out function
export const signOutUser = async () => {
  try {
    await signOut(auth);
    return true;
  } catch (error) {
    console.error("Error signing out:", error);
    return false;
  }
};

// Get current user
export const getCurrentUser = (): User | null => {
  return auth.currentUser;
};

// Get the current user's Firebase ID token for server-side authentication
export const getAuthToken = async (): Promise<string | null> => {
  const user = auth.currentUser;
  if (!user) return null;
  try {
    return await user.getIdToken();
  } catch {
    return null;
  }
};

// Listen to auth state changes
export const onAuthChange = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, callback);
};

// Initialize Gemini models using Firebase AI Logic with safety settings
const geminiPro = getGenerativeModel(vertexAI, { 
  model: "gemini-1.5-pro",
  safetySettings
});

const geminiFlash = getGenerativeModel(vertexAI, { 
  model: "gemini-1.5-flash",
  safetySettings
});

export { auth, app, analytics, vertexAI, geminiPro, geminiFlash };