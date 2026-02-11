// src/middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "dein_geheimnis",
);

export async function middleware(request: NextRequest) {
  const session = request.cookies.get("session")?.value;
  console.log(
    "MIDDLEWARE CHECK:",
    request.nextUrl.pathname,
    "Session da?",
    !!session,
  );

  // 1. Schütze den Admin-Bereich
  if (request.nextUrl.pathname.startsWith("/admin")) {
    if (!session) return NextResponse.redirect(new URL("/login", request.url));

    try {
      const { payload } = await jwtVerify(session, SECRET);
      if (payload.roles !== "admin") {
        return NextResponse.redirect(new URL("/", request.url)); // Kein Admin? Zurück zur Startseite!
      }
    } catch (error) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  // 2. Verhindere Login/Register Zugriff, wenn bereits eingeloggt
  if (
    session &&
    (request.nextUrl.pathname === "/login" ||
      request.nextUrl.pathname === "/register")
  ) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/login", "/register", "/checkout"],
};
