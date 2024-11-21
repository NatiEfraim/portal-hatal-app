/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: "http",
				hostname: "216.1.103.30",
				port: "9000",
				pathname: "/portalhatal/images/**",
			},
		],
	},
};

export default nextConfig;
