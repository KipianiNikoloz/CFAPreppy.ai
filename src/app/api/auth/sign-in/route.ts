import { NextResponse, type NextRequest } from "next/server";
import { encodeSession, sessionCookieName } from "@/lib/auth/session";
import type { UserRole } from "@/lib/domain/types";

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const email = String(formData.get("email") ?? "candidate@cfapreppy.local");
  const role = String(formData.get("role") ?? "learner") === "admin" ? "admin" : "learner";
  const session = encodeSession({
    userId: role === "admin" ? "admin-demo-user" : "learner-demo-user",
    email,
    role: role as UserRole,
  });
  const redirectTo = role === "admin" ? "/admin/questions" : "/app/dashboard";
  const response = NextResponse.redirect(new URL(redirectTo, request.url), 303);

  response.cookies.set(sessionCookieName, session, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });

  return response;
}
