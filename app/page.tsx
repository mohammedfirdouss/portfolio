import Link from "next/link";
import { Fragment } from "react";
import {
	allProjects,
	allBlogs,
	allTalks,
	allOpenSources,
	allExperiences,
	type Blog,
} from "contentlayer/generated";
import { slugifyTag } from "./lib/tags";
import { postLinks, type ExternalLink } from "./lib/posts";
import { CoverArt } from "./components/cover-art";
import { Portrait } from "./components/field-notes";
import { ScrollRow } from "./components/scroll-row";

type Entry = {
	key: string;
	title: string;
	href: string;
	date?: string;
	dateStyle: "day" | "month";
	// One-line result shown under the title (selected work only).
	summary?: string;
	// Headline number for the work card, e.g. { value: "1.9s", label: "..." }.
	stat?: { value: string; label: string };
	tags?: { label: string; href?: string }[];
	links?: ExternalLink[];
};

function formatDate(date: string, style: Entry["dateStyle"]) {
	return new Date(date).toLocaleDateString("en-us", {
		timeZone: "UTC",
		year: "numeric",
		month: "long",
		day: style === "day" ? "numeric" : undefined,
	});
}

function Section({
	title,
	entries,
	viewAll,
}: {
	title: string;
	entries: Entry[];
	viewAll?: string;
}) {
	return (
		<section>
			<h2 className="section-title">{title}</h2>
			{entries.map((entry) => (
				<article key={entry.key}>
					<h3 className="post-title">
						<Link href={entry.href} className="prose-link">
							{entry.title}
						</Link>
					</h3>
					{entry.summary && <p className="entry-summary">{entry.summary}</p>}
					<p className="post-meta">
						{entry.date && formatDate(entry.date, entry.dateStyle)}
						{entry.date && entry.tags && entry.tags.length > 0 && " │ "}
						{entry.tags?.map((tag, i) => (
							<Fragment key={tag.label}>
								{i > 0 && ", "}
								{tag.href ? (
									<Link href={tag.href} className="prose-link">
										{tag.label}
									</Link>
								) : (
									tag.label
								)}
							</Fragment>
						))}
						{entry.links?.map((link, i) => (
							<Fragment key={link.href}>
								{i === 0 ? " │ " : ", "}
								<a
									href={link.href}
									target="_blank"
									rel="noopener noreferrer"
									className="prose-link"
								>
									{link.label} ↗
								</a>
							</Fragment>
						))}
					</p>
				</article>
			))}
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
	const toBlogEntry = (post: Blog): Entry => ({
		key: post.slug,
		title: post.title,
		href: `/blog/${post.slug}`,
		date: post.publishedAt,
		dateStyle: "day",
		tags: post.tags?.map((t) => ({
			label: t,
			href: `/tags/${slugifyTag(t)}`,
		})),
		links: postLinks(post),
	});

	const blogs: Entry[] = allBlogs
		.filter((p) => !p.draft)
		.sort((a, b) => byDateDesc(a.publishedAt, b.publishedAt))
		.slice(0, 8)
		.map(toBlogEntry);

	// Selected work: anything with a one-line `highlight` in its frontmatter.
	// Open source first, then projects, newest first.
	const selected: Entry[] = [
		...allOpenSources
			.filter((c) => c.published !== false && c.highlight)
			.sort((a, b) => byDateDesc(a.date, b.date))
			.map(
				(contrib): Entry => ({
					key: `open-source-${contrib.slug}`,
					title: contrib.title,
					href: `/open-source/${contrib.slug}`,
					date: contrib.date,
					dateStyle: "month",
					summary: contrib.highlight,
					stat: contrib.stats?.[0],
					tags: [{ label: "open source", href: "/open-source" }],
				}),
			),
		...allProjects
			.filter((p) => p.published && p.highlight)
			.sort((a, b) => byDateDesc(a.date, b.date))
			.map(
				(project): Entry => ({
					key: `project-${project.slug}`,
					title: project.title,
					href: `/projects/${project.slug}`,
					date: project.date,
					dateStyle: "month",
					summary: project.highlight,
					stat: project.stats?.[0],
					tags: [{ label: "project", href: "/projects" }],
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
	const openSource: Entry[] = allOpenSources
		.filter((c) => c.published !== false && !c.highlight)
		.sort((a, b) => byDateDesc(a.date, b.date))
		.slice(0, 3)
		.map((contrib) => ({
			key: contrib.slug,
			title: contrib.title,
			href: `/open-source/${contrib.slug}`,
			date: contrib.date,
			dateStyle: "month",
		}));

	const talks: Entry[] = allTalks
		.filter((t) => t.published !== false)
		.sort((a, b) => byDateDesc(a.date, b.date))
		.slice(0, 3)
		.map((talk) => ({
			key: talk.slug,
			title: talk.title,
			href: `/talks/${talk.slug}`,
			date: talk.date,
			dateStyle: "month",
			tags: [{ label: talk.event }],
		}));

	return (
		<div>
			<div className="home-intro">
				<div className="home-hero">
					<Portrait src="/photos/me.jpg" alt="Mohammed Firdous" />
					<p>
						I&apos;m Mohammed Firdous, a software engineer working on cloud
						infrastructure and lately AI agents: how they&apos;re built,
						deployed and kept reliable in production.
					</p>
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
					as an LFX Mentee. I&apos;m now a maintainer and an LFX Mentor there,
					and in October I turned the plugin into a{" "}
					<Link
						href="/projects/PipecdMulticlusterWorkshop"
						className="prose-link"
					>
						hands-on workshop
					</Link>{" "}
					for Pre-DevFest Ibadan 2026.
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
							<li key={entry.key} className="work-card">
								<Link href={entry.href} className="work-card__link">
									<CoverArt
										seed={entry.key}
										label={
											entry.date
												? new Date(entry.date).getUTCFullYear().toString()
												: undefined
										}
										className="work-card__art"
									/>
									<span className="work-card__body">
										<span className="work-card__kind">
											{entry.tags?.[0]?.label}
										</span>
										<span className="work-card__title">{entry.title}</span>
										{entry.stat ? (
											<span className="work-card__stat">
												<strong>{entry.stat.value}</strong> {entry.stat.label}
											</span>
										) : (
											<span className="work-card__summary">
												{entry.summary}
											</span>
										)}
									</span>
								</Link>
							</li>
						))}
					</ScrollRow>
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
									{exp.logo && (
										<img src={exp.logo} alt="" className="company-logo" />
									)}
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
								<span className="experience-dates">
									{formatYearSpan(exp.startDate, exp.endDate)}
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
				<h2 className="section-title">connect</h2>
				<p>
					I&apos;m always happy to talk about cloud infrastructure, running
					agents in production, and getting into open source or LFX Mentorship.
					Email me at{" "}
					<span className="whitespace-nowrap">
						mohammedfirdous682 [at] gmail [dot] com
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
			</section>
		</div>
	);
}

function formatYearSpan(start: string, end?: string) {
	const fmt = (d: string) =>
		new Date(d).toLocaleDateString("en-us", {
			timeZone: "UTC",
			year: "numeric",
			month: "short",
		});
	return `${fmt(start)} – ${end ? fmt(end) : "now"}`;
}
