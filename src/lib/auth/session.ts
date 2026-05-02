import type { UserRole } from "@/lib/domain/types";

export const sessionCookieName = "cfa_preppy_session";

export type AppSession = {
  userId: string;
  email: string;
  role: UserRole;
};

export function encodeSession(session: AppSession) {
  return Buffer.from(JSON.stringify(session), "utf8").toString("base64url");
}

export function decodeSession(value: string | undefined): AppSession | null {
  if (!value) return null;

  try {
    const parsed = JSON.parse(Buffer.from(value, "base64url").toString("utf8")) as AppSession;
    if (!parsed.userId || !parsed.email || !["learner", "admin"].includes(parsed.role)) return null;
    return parsed;
  } catch {
    return null;
  }
}
