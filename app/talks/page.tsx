import Link from "next/link";
import { allTalks } from "contentlayer/generated";
import { formatMonth } from "@/app/components/post-layout";
import { pageMetadata, siteShareImage } from "@/app/lib/metadata";

export const metadata = pageMetadata({
	title: "Talks",
	description:
		"Talks on cloud, AWS, serverless, and open source, including LFX Mentorship and contributing to CNCF projects.",
	path: "/talks",
	image: siteShareImage,
});

export default function TalksPage() {
	const talks = allTalks
		.filter((t) => t.published !== false)
		.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

	return (
		<div>
			<h1 className="page-title">talks</h1>
			<p className="measure mb-7">
				I talk about cloud, AWS and serverless, and lately about open source and
				how mentorship got me contributing to CNCF projects. If you&apos;d like
				me to speak at your event, reach out on{" "}
				<a
					href="https://www.linkedin.com/in/mohammedfirdousaraoye/"
					target="_blank"
					rel="noopener noreferrer"
					className="prose-link"
				>
					LinkedIn
				</a>
				.
			</p>
			{talks.map((talk) => (
				<article key={talk.slug}>
					<h2 className="post-title">
						<Link href={`/talks/${talk.slug}`} className="prose-link">
							{talk.title}
						</Link>
					</h2>
					<p className="post-meta">
						{formatMonth(talk.date)}
						{talk.event && ` │ ${talk.event}`}
						{talk.url && (
							<>
								{" │ "}
								<a
									href={talk.url}
									target="_blank"
									rel="noopener noreferrer"
									className="prose-link"
								>
									watch ↗
								</a>
							</>
						)}
					</p>
				</article>
			))}
		</div>
	);
}
