import { NextResponse, userAgent } from "next/server";

export function middleware(request) {
	const url = request.nextUrl;
	const { browser } = userAgent(request);

	if (url.pathname === "/unsupported.html") {
		return NextResponse.next();
	}
	console.log(userAgent(request));
	// if browser parsing failed redirect to unsupported
	if (!browser?.name || !browser?.major) {
		console.warn(
			"User-Agent parsing failed:",
			request.headers.get("user-agent")
		);
		url.pathname = "/unsupported.html";
		return NextResponse.redirect(url);
	}

	if (browser?.name === "Chrome" && Number(browser?.major) < 91) {
		url.pathname = "/unsupported.html";
		return NextResponse.redirect(url);
	}

	return NextResponse.next();
}
