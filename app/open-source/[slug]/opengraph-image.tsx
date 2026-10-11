import { allOpenSources } from "contentlayer/generated";
import { renderPageOgImage, ogSize } from "@/app/lib/og-image";

export const dynamicParams = false;
export const alt = "Mohammed Firdous";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams(): { slug: string }[] {
	// Match the page: every open source entry gets a page.
	return allOpenSources.map((item) => ({ slug: item.slug }));
}

export default async function Image({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const item = allOpenSources.find((entry) => entry.slug === slug);

	return renderPageOgImage({
		title: item?.title ?? "Open source",
		kicker: "Open source",
	});
}
