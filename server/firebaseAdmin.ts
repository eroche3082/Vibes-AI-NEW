import * as admin from "firebase-admin";
import type { ServiceAccount } from "firebase-admin";

export interface FirebaseTokenPayload {
  uid: string;
  email: string | null;
  emailVerified: boolean;
  displayName: string | null;
}

function getApp(): admin.app.App {
  if (admin.apps.length > 0 && admin.apps[0] != null) {
    return admin.apps[0];
  }

  const credentialsJson = process.env.GOOGLE_CREDENTIALS;
  if (credentialsJson) {
    try {
      const serviceAccount = JSON.parse(credentialsJson) as ServiceAccount;
      return admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
    } catch (err) {
      console.error("Failed to parse GOOGLE_CREDENTIALS for Firebase Admin:", err);
    }
  }

  const projectId = process.env.VITE_FIREBASE_PROJECT_ID || "sb-vibes-ai";
  return admin.initializeApp({ projectId });
}

export async function verifyFirebaseToken(idToken: string): Promise<FirebaseTokenPayload> {
  const app = getApp();
  const decoded = await admin.auth(app).verifyIdToken(idToken);
  return {
    uid: decoded.uid,
    email: decoded.email ?? null,
    emailVerified: decoded.email_verified ?? false,
    displayName: decoded.name ?? null,
  };
}
