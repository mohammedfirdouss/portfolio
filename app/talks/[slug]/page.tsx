import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/app/lib/metadata";
import { Mdx } from "@/app/components/mdx";
import { ReadingSettings } from "@/app/components/reading-settings";
import {
	PostHeader,
	PostFooter,
	neighbours,
} from "@/app/components/post-layout";
import { OutcomeProofBlock } from "@/app/components/outcome-proof-block";
import { YoutubeEmbed } from "@/app/components/youtube-embed";
import { getYoutubeEmbedId, getYoutubeStartSeconds } from "@/app/lib/youtube";
import { allTalks } from "contentlayer/generated";

type Props = {
	params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams(): Promise<{ slug: string }[]> {
	return allTalks.map((talk) => ({
		slug: talk.slug,
	}));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params;
	const talk = allTalks.find((entry) => entry.slug === slug);
	if (!talk) return {};
	return pageMetadata({
		title: talk.title,
		description: talk.summary,
		path: `/talks/${slug}`,
	});
}

export default async function TalkDetailPage({ params }: Props) {
	const { slug } = await params;
	const talk = allTalks.find((entry) => entry.slug === slug);

	if (!talk) {
		notFound();
	}

	const embedId = talk.url ? getYoutubeEmbedId(talk.url) : null;
	const embedStart = talk.url ? getYoutubeStartSeconds(talk.url) : null;

	const { previous, next } = neighbours(
		allTalks.filter((t) => t.published !== false),
		slug,
		"/talks",
	);

	return (
		<div className="reading-page">
			<PostHeader
				title={talk.title}
				meta={[
					new Date(talk.date).toLocaleDateString("en-us", {
						timeZone: "UTC",
						year: "numeric",
						month: "long",
						day: "numeric",
					}),
					talk.event,
					talk.url && !embedId && (
						<a
							href={talk.url}
							target="_blank"
							rel="noopener noreferrer"
							className="prose-link"
						>
							watch
						</a>
					),
				]}
				actions={<ReadingSettings />}
				summary={talk.summary}
			/>
			{embedId && (
				<div className="mb-7">
					<YoutubeEmbed id={embedId} title={talk.title} start={embedStart} />
					<p className="post-meta mt-2">
						<a
							href={talk.url}
							target="_blank"
							rel="noopener noreferrer"
							className="prose-link"
						>
							watch on YouTube ↗
						</a>
					</p>
				</div>
			)}
			<OutcomeProofBlock
				outcomes={talk.outcomes}
				roleHighlights={talk.roleHighlights}
				proofLinks={talk.proofLinks}
			/>
			<article>
				<Mdx code={talk.body.code} />
			</article>
			<PostFooter previous={previous} next={next} />
		</div>
	);
}
