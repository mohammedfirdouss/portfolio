import { allTalks } from "contentlayer/generated";
import { renderPageOgImage, ogSize } from "@/app/lib/og-image";

export const dynamicParams = false;
export const alt = "Mohammed Firdous";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams(): { slug: string }[] {
	// Match the page: every talk gets a page.
	return allTalks.map((talk) => ({ slug: talk.slug }));
}

export default async function Image({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const talk = allTalks.find((entry) => entry.slug === slug);

	return renderPageOgImage({
		title: talk?.title ?? "Talk",
		kicker: "Talk",
		subtitle: talk?.event,
	});
}
