import { NextResponse } from "next/server";

export default function middleware() {
  // Middleware placeholder - in production, check auth session here
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$).*)",
  ],
};
