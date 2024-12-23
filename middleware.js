import { NextResponse, userAgent } from "next/server";

export function middleware(request) {
	const url = request.nextUrl;
	const { browser } = userAgent(request);

	if (url.pathname === "/unsupported.html") {
		if (
			browser?.name !== "Chrome" ||
			(browser?.name === "Chrome" && Number(browser?.major) >= 91)
		) {
			url.pathname = "/";
			return NextResponse.redirect(url);
		}
		return NextResponse.next();
	}

	if (browser?.name === "Chrome" && Number(browser?.major) < 91) {
		url.pathname = "/unsupported.html";
		return NextResponse.redirect(url);
	}

	return NextResponse.next();
}
