import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    // Hier könntest du zusätzliche Logik einbauen
    return NextResponse.next();
  },
  {
    callbacks: {
      // Die Middleware wird nur ausgeführt, wenn authorized true zurückgibt
      authorized: ({ token }) => !!token,
    },
    pages: {
      signIn: "/login",
    },
  },
);

export const config = {
  // Schütze alle relevanten Pfade
  matcher: ["/todo/:path*", "/api/todos/:path*"],
};
