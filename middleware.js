import { NextResponse, userAgent } from "next/server";

export function middleware(request) {
	const url = request.nextUrl;
	const { browser } = userAgent(request);

	if (url.pathname === "/unsupported.html") {
		return NextResponse.next();
	}

	if (browser?.name === "Chrome" && browser?.major < 91) {
		url.pathname = "/unsupported.html";
		return NextResponse.redirect(url);
	}

	return NextResponse.next(url);
}
