/** @type {import('next').NextConfig} */
const nextConfig = {
	output: "standalone",
	images: {
		unoptimized: true,
		remotePatterns: [
			{
				protocol: "https",
				hostname: "hatals3.idf",
				port: "8443",
				pathname: "/portalhataldev/public/**",
			},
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
