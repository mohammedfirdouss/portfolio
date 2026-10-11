import type { Metadata } from "next";

/**
 * Title, description and share card fields for a detail page. The share
 * image comes from the route's `opengraph-image.tsx`, which Next.js adds on
 * top of whatever is returned here.
 */
export function pageMetadata({
	title,
	description,
	path,
	type = "website",
	publishedTime,
}: {
	title: string;
	description?: string;
	/** Site-relative path, e.g. "/talks/my-talk". */
	path: string;
	type?: "website" | "article";
	publishedTime?: string;
}): Metadata {
	return {
		title,
		description,
		alternates: { canonical: path },
		openGraph: {
			title,
			description,
			url: path,
			siteName: "Mohammed Firdous",
			locale: "en-US",
			type,
			...(type === "article" && publishedTime ? { publishedTime } : {}),
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
		},
	};
}
