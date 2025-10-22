/** @type {import('next').NextConfig} */
const nextConfig = {
	// output: "standalone",
	images: {
		remotePatterns: [
			// PROD
			{
				protocol: "https",
				hostname: "216.1.103.30",
				port: "9000",
				pathname: "/portalhatal/images/**",
			},
			// DEV
			{
				protocol: "https",
				hostname: "hatal-s3.idf",
				port: "9000",
				pathname: "/portalhataldev/images/**",
			},
			// LOCAL
			// {
			// 	protocol: "http",
			// 	hostname: "localhost",
			// 	port: "8000",
			// 	pathname: "/storage/public/**",
			// },
		],
	},
};

export default nextConfig;
