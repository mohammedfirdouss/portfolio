import { allProjects } from "contentlayer/generated";
import { WorkCard } from "@/app/components/entry-list";
import { ProjectList } from "@/app/components/project-list";
import { pageMetadata, siteShareImage } from "@/app/lib/metadata";

export const metadata = pageMetadata({
	title: "Projects",
	description:
		"Things I've built, from production systems to hackathon builds and quick experiments, across cloud infrastructure and AI.",
	path: "/projects",
	image: siteShareImage,
});

export default async function ProjectsPage() {
	const projects = allProjects
		.filter((p) => p.published)
		.sort(
			(a, b) =>
				new Date(b.date ?? Number.POSITIVE_INFINITY).getTime() -
				new Date(a.date ?? Number.POSITIVE_INFINITY).getTime(),
		);
	const featured = projects.filter((p) => p.featured);
	const archive = projects.filter((p) => !p.featured);

	return (
		<div>
			<h1 className="page-title">projects</h1>
			<p className="mb-7">
				Things I&apos;ve built, from production systems to hackathon builds and
				quick experiments.
			</p>
			<hr />

			{featured.length > 0 && (
				<section>
					<h2 className="section-title">featured</h2>
					<p className="post-meta">The ones I&apos;d show first.</p>
					<ul className="card-grid">
						{featured.map((project) => (
							<WorkCard
								key={project.slug}
								entry={{
									// Same seed as the homepage card, so the art matches.
									key: `project-${project.slug}`,
									title: project.title,
									href: `/projects/${project.slug}`,
									year: project.date
										? new Date(project.date).getUTCFullYear().toString()
										: undefined,
									stat: project.stats?.[0],
									summary: project.description,
								}}
							/>
						))}
					</ul>
					<hr />
				</section>
			)}

			{archive.length > 0 && (
				<section>
					<h2 className="section-title">archive</h2>
					<p className="post-meta">
						Earlier projects, experiments and hackathon builds.
					</p>
					<ProjectList projects={archive} />
				</section>
			)}
		</div>
	);
}
