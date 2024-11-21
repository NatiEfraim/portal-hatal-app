/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		contentSecurityPolicy:
			// This policy restricts resources to trusted sources for security:
			// - 'default-src' allows content only from the same origin ('self')
			// - 'img-src' allows images from the same origin, localhost (http://localhost:8000), and data URIs
			// - 'script-src' allows scripts only from the same origin ('self')
			// This helps prevent attacks like XSS and data injection by limiting where content can be loaded from.
			"default-src 'self'; img-src 'self' http://localhost:8000 data:; script-src 'self'; ",
		remotePatterns: [
			{
				protocol: "http",
				// hostname: "portalhataldev.idf",
				hostname: "localhost",
				// hostname: "host.docker.internal",
				port: "8000",
				pathname: "/storage/images/**",
			},
		],
	},
};

export default nextConfig;
