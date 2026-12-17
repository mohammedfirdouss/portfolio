import Link from "next/link";
import {
	allProjects,
	allBlogs,
	allTalks,
	allOpenSources,
	allExperiences,
} from "contentlayer/generated";
import {
	type CardEntry,
	CompanyLogo,
	EntryList,
	formatShortDay,
	formatShortMonth,
	formatSpan,
	type RowEntry,
	WorkCard,
} from "./components/entry-list";
import { DeployWindowToy } from "./components/deploy-window-toy";
import { Portrait } from "./components/field-notes";
import { CopyEmail, TimeGap } from "./components/live-details";
import { ScrollRow } from "./components/scroll-row";

// The canonical URL for "/". Setting `alternates` replaces the root layout's,
// so the feed link is repeated here.
export const metadata = {
	alternates: {
		canonical: "/",
		types: { "application/rss+xml": "/rss.xml" },
	},
};

function Section({
	title,
	entries,
	viewAll,
}: {
	title: string;
	entries: RowEntry[];
	viewAll?: string;
}) {
	return (
		<section>
			<h2 className="section-title">{title}</h2>
			<EntryList entries={entries} />
			{viewAll && (
				<p className="view-all">
					<Link href={viewAll} className="prose-link">
						View all →
					</Link>
				</p>
			)}
			<hr />
		</section>
	);
}

const byDateDesc = (a?: string, b?: string) =>
	new Date(b ?? 0).getTime() - new Date(a ?? 0).getTime();

export default function Home() {
	// Title and date only; tags live on /blog.
	const blogs: RowEntry[] = allBlogs
		.filter((p) => !p.draft)
		.sort((a, b) => byDateDesc(a.publishedAt, b.publishedAt))
		.slice(0, 5)
		.map((post) => ({
			key: post.slug,
			title: post.title,
			href: `/blog/${post.slug}`,
			date: post.publishedAt && formatShortDay(post.publishedAt),
		}));

	// Selected work: anything with a one-line `highlight` in its frontmatter.
	// Open source first, then projects, newest first.
	const year = (date?: string) =>
		date ? new Date(date).getUTCFullYear().toString() : undefined;
	const selected: CardEntry[] = [
		...allOpenSources
			.filter((c) => c.published !== false && c.highlight)
			.sort((a, b) => byDateDesc(a.date, b.date))
			.map(
				(contrib): CardEntry => ({
					key: `open-source-${contrib.slug}`,
					title: contrib.title,
					href: `/open-source/${contrib.slug}`,
					kind: "open source",
					year: year(contrib.date),
					summary: contrib.highlight,
					stat: contrib.stats?.[0],
				}),
			),
		...allProjects
			.filter((p) => p.published && p.highlight)
			.sort((a, b) => byDateDesc(a.date, b.date))
			.map(
				(project): CardEntry => ({
					key: `project-${project.slug}`,
					title: project.title,
					href: `/projects/${project.slug}`,
					kind: "project",
					year: year(project.date),
					summary: project.highlight,
					stat: project.stats?.[0],
				}),
			),
	];

	// Current roles first, then by when they ended.
	const now = new Date().toISOString();
	const experience = [...allExperiences].sort(
		(a, b) =>
			byDateDesc(a.endDate ?? now, b.endDate ?? now) ||
			byDateDesc(a.startDate, b.startDate),
	);

	// Other projects live on /projects; selected ones are listed above.
	const openSource: RowEntry[] = allOpenSources
		.filter((c) => c.published !== false && !c.highlight)
		.sort((a, b) => byDateDesc(a.date, b.date))
		.slice(0, 3)
		.map((contrib) => ({
			key: contrib.slug,
			title: contrib.title,
			href: `/open-source/${contrib.slug}`,
			date: contrib.date && formatShortMonth(contrib.date),
		}));

	const talks: RowEntry[] = allTalks
		.filter((t) => t.published !== false)
		.sort((a, b) => byDateDesc(a.date, b.date))
		.slice(0, 3)
		.map((talk) => ({
			key: talk.slug,
			title: talk.title,
			href: `/talks/${talk.slug}`,
			date: talk.date && formatShortMonth(talk.date),
			note: talk.event,
		}));

	return (
		<div>
			<div className="home-intro">
				<div className="home-hero">
					<Portrait src="/photos/me.jpg" alt="Mohammed Firdous" />
					<div>
						<p className="home-location">Lagos, Nigeria · WAT · UTC+1</p>
						<p>
							I&apos;m Mohammed Firdous, a software engineer working on cloud
							infrastructure and lately AI agents: how they&apos;re built,
							deployed and kept reliable in production.
						</p>
					</div>
				</div>
				<p>
					Most of my open source work runs through{" "}
					<a
						href="https://pipecd.dev"
						target="_blank"
						rel="noopener noreferrer"
						className="prose-link"
					>
						PipeCD
					</a>
					, a CNCF continuous delivery project. I started with{" "}
					<Link href="/open-source/pipecd-template-fix" className="prose-link">
						one bug fix
					</Link>{" "}
					in July 2025, then built most of its{" "}
					<Link
						href="/open-source/pipecd-kubernetes-multicluster-plugin"
						className="prose-link"
					>
						Kubernetes multi-cluster plugin
					</Link>{" "}
					as an LFX Mentee. I&apos;m now a maintainer there, and was an LFX
					Mentor for Term 3 of 2026.
				</p>
				<p>
					Outside PipeCD I build things to see how they behave when something
					goes wrong: a{" "}
					<Link href="/projects/Netpulse" className="prose-link">
						network prober
					</Link>{" "}
					tested against real injected faults, a{" "}
					<Link href="/projects/KafkaFailureDrills" className="prose-link">
						Kafka cluster
					</Link>{" "}
					broken on purpose three ways, and a{" "}
					<Link href="/projects/DeployWindowOperator" className="prose-link">
						Kubernetes operator
					</Link>{" "}
					that holds deploys outside agreed hours. I&apos;ve also placed in
					three hackathons, winning two.
				</p>
			</div>
			<hr />
			{selected.length > 0 && (
				<section>
					<h2 className="section-title">work</h2>
					<ScrollRow label="work">
						{selected.map((entry) => (
							<WorkCard key={entry.key} entry={entry} />
						))}
					</ScrollRow>
					<DeployWindowToy compact />
					<p className="view-all">
						<Link href="/projects" className="prose-link">
							All projects →
						</Link>
					</p>
					<hr />
				</section>
			)}
			<section>
				<h2 className="section-title">experience</h2>
				<ul className="experience-list">
					{experience.map((exp) => (
						<li key={exp.slug}>
							<p className="experience-row">
								<span className="experience-role">
									<CompanyLogo src={exp.logo} />
									{exp.role},{" "}
									{exp.companyUrl ? (
										<a
											href={exp.companyUrl}
											target="_blank"
											rel="noopener noreferrer"
											className="prose-link"
										>
											{exp.company}
										</a>
									) : (
										exp.company
									)}
								</span>
								<span className="meta-date">
									{formatSpan(exp.startDate, exp.endDate)}
								</span>
							</p>
							<p className="experience-summary">{exp.description}</p>
						</li>
					))}
				</ul>
				<p className="view-all">
					<Link href="/experience" className="prose-link">
						Full history →
					</Link>
				</p>
				<hr />
			</section>
			<Section title="writing" entries={blogs} viewAll="/blog" />
			<Section
				title="open source"
				entries={openSource}
				viewAll="/open-source"
			/>
			<Section title="talks" entries={talks} viewAll="/talks" />
			<section>
				<h2 className="section-title">off the clock</h2>
				<p className="mb-7">
					Away from work I play football and watch documentaries.
				</p>
				<hr />
			</section>
			<section>
				<h2 className="section-title">connect</h2>
				<p>
					I&apos;m always happy to talk about cloud infrastructure, running
					agents in production, and getting into open source or LFX Mentorship.
					Email me at{" "}
					<span className="whitespace-nowrap">
						mohammedfirdous682 [at] gmail [dot] com
					</span>{" "}
					<span className="whitespace-nowrap">
						(<CopyEmail />)
					</span>
					, or find me on{" "}
					<a
						href="https://github.com/mohammedfirdouss"
						target="_blank"
						rel="noopener noreferrer"
						className="prose-link"
					>
						GitHub
					</a>{" "}
					and{" "}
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
				<TimeGap />
			</section>
		</div>
	);
}
