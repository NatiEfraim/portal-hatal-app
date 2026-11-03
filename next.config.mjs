// bucket name per environment: "portalhataldev" on DEV, "portalhatal" on PROD (set in the Dockerfiles)
const s3Bucket = process.env.S3_BUCKET || "portalhatal";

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
				pathname: `/${s3Bucket}/public/**`,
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
