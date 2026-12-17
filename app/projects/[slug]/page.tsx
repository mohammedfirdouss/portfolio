import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/app/lib/metadata";
import { publicImageSize } from "@/app/lib/image-size";
import { Mdx } from "@/app/components/mdx";
import { ReadingSettings } from "@/app/components/reading-settings";
import { OutcomeProofBlock } from "@/app/components/outcome-proof-block";
import {
	PostHeader,
	PostFooter,
	formatMonth,
	neighbours,
	repositoryUrl,
} from "@/app/components/post-layout";
import { allProjects } from "contentlayer/generated";
import { CoverArt } from "@/app/components/cover-art";
import { StatRow } from "@/app/components/field-notes";
import { DeployWindowToy } from "@/app/components/deploy-window-toy";

// Projects with a small interactive demo, shown under the headline numbers.
const demos: Record<string, React.ComponentType> = {
	DeployWindowOperator: DeployWindowToy,
};

type Props = {
	params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams(): Promise<{ slug: string }[]> {
	return allProjects
		.filter((project) => project.published)
		.map((project) => ({
			slug: project.slug,
		}));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params;
	const project = allProjects.find((entry) => entry.slug === slug);
	if (!project) return {};
	return pageMetadata({
		title: project.title,
		description: project.description,
		path: `/projects/${slug}`,
	});
}

export default async function PostPage({ params }: Props) {
	const { slug } = await params;
	const project = allProjects.find((entry) => entry.slug === slug);

	if (!project) {
		notFound();
	}

	const Demo = demos[slug];

	const { previous, next } = neighbours(
		allProjects.filter((p) => p.published),
		slug,
		"/projects",
	);

	return (
		<div className="reading-page">
			<PostHeader
				title={project.title}
				meta={[
					project.date && formatMonth(project.date),
					project.role,
					project.repository && (
						<a
							href={repositoryUrl(project.repository)}
							target="_blank"
							rel="noopener noreferrer"
							className="prose-link"
						>
							source
						</a>
					),
				]}
				actions={<ReadingSettings />}
				summary={project.description}
			/>
			<div className="cover-band">
				{project.banner ? (
					<img
						src={project.banner}
						alt={project.title}
						{...publicImageSize(project.banner)}
					/>
				) : (
					<CoverArt
						seed={`project-${project.slug}`}
						label={
							project.date
								? new Date(project.date).getUTCFullYear().toString()
								: undefined
						}
					/>
				)}
			</div>
			<StatRow stats={project.stats} />
			{Demo && <Demo />}
			{project.problem && (
				<section className="post-body">
					<h2 className="proof-heading">The problem</h2>
					<p>{project.problem}</p>
				</section>
			)}
			<OutcomeProofBlock
				outcomes={project.outcomes}
				roleHighlights={project.roleHighlights}
				proofLinks={project.proofLinks}
				repository={project.repository}
			/>
			<article>
				<Mdx code={project.body.code} />
			</article>
			<PostFooter previous={previous} next={next} />
		</div>
	);
}
