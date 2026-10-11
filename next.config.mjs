/** @type {import('next').NextConfig} */
const nextConfig = {
	// output: "standalone",
	images: {
		// Next 16 refuses to optimize images from hosts that resolve to a private IP; the local MinIO
		// (localhost:9000) needs this, so it is only enabled under `next dev`
		dangerouslyAllowLocalIP: process.env.NODE_ENV === "development",
		remotePatterns: [
			// PROD (disabled): { protocol: "https", hostname: "216.1.103.30", port: "9000", pathname: "/portalhatal/images/**" }
			// DEV
			{
				protocol: "https",
				hostname: "hatal-s3.idf",
				port: "8443",
				pathname: "/portalhataldev/public/**",
			},
			// LOCAL (MinIO) - only allowed under `next dev`
			...(process.env.NODE_ENV === "development"
				? [
						{
							protocol: "http",
							hostname: "localhost",
							port: "9000",
							pathname: "/portal-hatal-bucket/public/**",
						},
				  ]
				: []),
		],
	},
};

export default nextConfig;
