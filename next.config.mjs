import { withContentlayer } from "next-contentlayer2";
import withBundleAnalyzer from "@next/bundle-analyzer";

const bundleAnalyzer = withBundleAnalyzer({
	enabled: process.env.ANALYZE === "true",
});

/** @type {import('next').NextConfig} */
const nextConfig = {
	output: "export",
	// Static export for Cloudflare Pages - avoids Contentlayer 500s on Workers
	poweredByHeader: false,
	webpack(config) {
		// Contentlayer loads its generated data through a dynamic import that
		// webpack's cache cannot trace, which prints a harmless warning on
		// every dev compile. Only surface cache errors.
		config.infrastructureLogging = { level: "error" };
		return config;
	},
	images: {
		// Static export has no image optimization server.
		unoptimized: true,
	},
};

export default withContentlayer(bundleAnalyzer(nextConfig));
