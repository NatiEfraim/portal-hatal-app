/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: "http",
				hostname: "localhost",
				// hostname: "host.docker.internal",
				port: "8000",
				pathname: "/storage/images/**",
			},
		],
	},
};

export default nextConfig;
