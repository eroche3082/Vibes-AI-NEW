import { Request, Response, NextFunction } from "express";
import { verifyFirebaseToken, type FirebaseTokenPayload } from "./firebaseAdmin";
import { storage } from "./storage";
import type { User } from "@shared/schema";

declare global {
  namespace Express {
    interface Request {
      firebaseUser?: FirebaseTokenPayload;
      dbUserId?: number;
    }
  }
}

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authentication required" });
  }

  const idToken = authHeader.slice(7);
  try {
    req.firebaseUser = await verifyFirebaseToken(idToken);
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired authentication token" });
  }
}

const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || "")
  .split(",")
  .map((e) => e.trim())
  .filter(Boolean);

const ADMIN_UIDS = (process.env.ADMIN_UIDS || "")
  .split(",")
  .map((e) => e.trim())
  .filter(Boolean);

export async function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!req.firebaseUser) {
    return res.status(401).json({ message: "Authentication required" });
  }

  const { uid, email, emailVerified } = req.firebaseUser;

  const isAdminByUid = ADMIN_UIDS.length > 0 && ADMIN_UIDS.includes(uid);
  const isAdminByEmail =
    emailVerified === true &&
    email !== null &&
    ADMIN_EMAILS.length > 0 &&
    ADMIN_EMAILS.includes(email);

  if (!isAdminByUid && !isAdminByEmail) {
    return res.status(403).json({ message: "Administrator access required" });
  }

  next();
}

async function resolveDbUser(firebaseUser: FirebaseTokenPayload): Promise<User | undefined> {
  return storage.getUserByFirebaseUid(firebaseUser.uid);
}

export function requireSelf(paramName: string = "userId") {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (!req.firebaseUser) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const paramUserId = parseInt(req.params[paramName]);
    if (isNaN(paramUserId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    try {
      const dbUser = await resolveDbUser(req.firebaseUser);
      if (!dbUser) {
        return res.status(403).json({ message: "User account not found" });
      }

      if (dbUser.id !== paramUserId) {
        return res.status(403).json({ message: "Access denied" });
      }

      req.dbUserId = dbUser.id;
      next();
    } catch {
      return res.status(500).json({ message: "Error verifying user identity" });
    }
  };
}

export async function resolveAuthUser(req: Request, res: Response, next: NextFunction) {
  if (!req.firebaseUser) {
    return res.status(401).json({ message: "Authentication required" });
  }

  try {
    const dbUser = await resolveDbUser(req.firebaseUser);
    if (!dbUser) {
      return res.status(403).json({ message: "User account not found" });
    }

    req.dbUserId = dbUser.id;
    next();
  } catch {
    return res.status(500).json({ message: "Error resolving user account" });
  }
}
