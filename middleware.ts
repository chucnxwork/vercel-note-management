import { NextResponse } from "next/server";

import { auth } from "@/auth";

export default auth((request) => {
  if (request.nextUrl.pathname.startsWith("/notes") && !request.auth) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/notes/:path*"],
};
