import type { Request, Response, NextFunction } from "express";

const isProduction = process.env.NODE_ENV === "production";

export function requireAdminKey(req: Request, res: Response, next: NextFunction) {
  const adminKey = process.env.ADMIN_API_KEY;
  if (!adminKey) {
    if (isProduction) {
      return res.status(503).json({ message: "Admin access not configured" });
    }
    return next();
  }

  const provided = req.headers["x-admin-key"] as string | undefined;
  if (!provided || provided !== adminKey) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  next();
}

export function sanitizeError(error: unknown): string {
  if (isProduction) {
    return "An internal error occurred";
  }
  return error instanceof Error ? error.message : String(error);
}
