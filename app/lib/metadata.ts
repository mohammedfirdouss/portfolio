import type { Metadata } from "next";

/** The site-wide share image, rendered by `app/opengraph-image.tsx`. */
export const siteShareImage = {
	url: "/opengraph-image",
	width: 1200,
	height: 630,
	type: "image/png",
	alt: "Mohammed Firdous",
};

/**
 * Title, description, canonical URL and share card fields for a page. The share
 * image comes from the route's `opengraph-image.tsx`, which Next.js adds on
 * top of whatever is returned here.
 */
export function pageMetadata({
	title,
	description,
	path,
	type = "website",
	publishedTime,
	image,
}: {
	title: string;
	description?: string;
	/** Site-relative path, e.g. "/talks/my-talk". */
	path: string;
	type?: "website" | "article";
	publishedTime?: string;
	/**
	 * Share image for pages with no `opengraph-image.tsx` of their own. Setting
	 * `openGraph` here drops the image inherited from the root layout, so list
	 * pages pass `siteShareImage` to keep it.
	 */
	image?: typeof siteShareImage;
}): Metadata {
	return {
		title,
		description,
		// Setting `alternates` replaces the root layout's, so repeat the feed link.
		alternates: {
			canonical: path,
			types: { "application/rss+xml": "/rss.xml" },
		},
		openGraph: {
			title,
			description,
			url: path,
			siteName: "Mohammed Firdous",
			locale: "en-US",
			type,
			...(type === "article" && publishedTime ? { publishedTime } : {}),
			...(image ? { images: [image] } : {}),
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			...(image ? { images: [image] } : {}),
		},
	};
}
