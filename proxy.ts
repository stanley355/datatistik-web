import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { authApi } from "./lib/api";

export async function proxy(request: NextRequest) {
  const getSession = await authApi.getSession({
    cookie: request.headers.get("cookie"),
  });
  if (!getSession?.session) {
    return NextResponse.redirect(new URL('/auth', request.url))
  }

  return NextResponse.next();
}

export const config = {
  // Matches /dashboard and everything under /dashboards/*
  matcher: ["/dashboards", "/dashboards/:path*"],
};
