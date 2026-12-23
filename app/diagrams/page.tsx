import Link from "next/link";
import { allDiagrams } from "contentlayer/generated";
import { formatMonth } from "@/app/components/post-layout";
import { pageMetadata, siteShareImage } from "@/app/lib/metadata";

export const metadata = pageMetadata({
	title: "Diagrams",
	description:
		"Architecture diagrams for cloud infrastructure projects, AWS, Kubernetes, and serverless systems.",
	path: "/diagrams",
	image: siteShareImage,
});

export default function DiagramsPage() {
	const diagrams = allDiagrams
		.filter((d) => d.published !== false)
		.sort(
			(a, b) =>
				new Date(b.date ?? 0).getTime() - new Date(a.date ?? 0).getTime(),
		);

	return (
		<div>
			<h1 className="page-title">diagrams</h1>
			<p className="measure mb-7">
				Architecture diagrams for projects I have built. They show how the
				pieces fit together.
			</p>
			{diagrams.map((diagram) => (
				<article key={diagram.slug}>
					{diagram.screenshot && (
						<Link
							href={`/diagrams/${diagram.slug}`}
							className="block mb-3 overflow-hidden rounded-lg border border-[color:var(--rule)]"
							tabIndex={-1}
							aria-hidden="true"
						>
							<img
								src={diagram.screenshot}
								alt=""
								loading="lazy"
								className="w-full h-40 object-cover object-top hover:opacity-90 transition-opacity"
							/>
						</Link>
					)}
					<h2 className="post-title">
						<Link href={`/diagrams/${diagram.slug}`} className="prose-link">
							{diagram.title}
						</Link>
					</h2>
					{diagram.summary && (
						<p className={diagram.date ? "mb-[0.4375rem]" : "mb-7"}>
							{diagram.summary}
						</p>
					)}
					{diagram.date && (
						<p className="post-meta">{formatMonth(diagram.date)}</p>
					)}
				</article>
			))}
		</div>
	);
}
