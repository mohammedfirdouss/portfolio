import { allDiagrams } from "contentlayer/generated";
import { renderPageOgImage, ogSize } from "@/app/lib/og-image";

export const dynamicParams = false;
export const alt = "Mohammed Firdous";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams(): { slug: string }[] {
	// Match the page: every diagram gets a page.
	return allDiagrams.map((item) => ({ slug: item.slug }));
}

export default async function Image({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const item = allDiagrams.find((entry) => entry.slug === slug);

	return renderPageOgImage({
		title: item?.title ?? "Diagram",
		kicker: "Diagram",
	});
}
