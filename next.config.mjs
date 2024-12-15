/** @type {import('next').NextConfig} */
const nextConfig = {
	// output: "standalone",
	images: {
		remotePatterns: [
			// {
			// 	protocol: "http",
			// 	hostname: "216.1.103.30",
			// 	port: "9000",
			// 	pathname: "/portalhatal/images/**",
			// },
			{
				protocol: "http",
				hostname: "localhost",
				port: "8000",
				pathname: "/storage/images/**",
			},
		],
	},
};

export default nextConfig;
