import Link from "next/link";
import { allOpenSources, type OpenSource } from "contentlayer/generated";

export const metadata = {
	title: "Open Source",
	description:
		"I'm a maintainer of PipeCD, a CNCF project, and also contribute to GitLab: features, fixes and docs.",
};

export default function OpenSourcePage() {
	const contributions = allOpenSources
		.filter((c) => c.published !== false)
		.sort(
			(a, b) =>
				new Date(b.date ?? 0).getTime() - new Date(a.date ?? 0).getTime(),
		);

	const featured = contributions.filter((c) => c.featured);
	const rest = contributions.filter((c) => !c.featured);

	return (
		<div>
			<h1 className="page-title">open source</h1>
			<p className="mb-7">
				I&apos;m a maintainer of PipeCD, a CNCF project, and also contribute to
				GitLab: features, fixes and docs.
			</p>
			<hr />

			{featured.length > 0 && (
				<section>
					<h2 className="section-title">featured</h2>
					<p className="post-meta">The ones I&apos;d show first.</p>
					<div>
						{featured.map((contrib) => (
							<div key={contrib.slug}>
								<ContributionRow contrib={contrib} />
							</div>
						))}
					</div>
					<hr />
				</section>
			)}

			{rest.length > 0 && (
				<section>
					<h2 className="section-title">archive</h2>
					<p className="post-meta">
						Smaller fixes, docs and earlier contributions.
					</p>
					<div>
						{rest.map((contrib) => (
							<div key={contrib.slug}>
								<ContributionRow contrib={contrib} />
							</div>
						))}
					</div>
				</section>
			)}
		</div>
	);
}

function ContributionRow({ contrib }: { contrib: OpenSource }) {
	const meta = [
		contrib.project,
		contrib.date &&
			new Date(contrib.date).toLocaleDateString("en-us", {
				timeZone: "UTC",
				year: "numeric",
				month: "long",
			}),
	].filter(Boolean);

	return (
		<article>
			<h3 className="post-title">
				<Link href={`/open-source/${contrib.slug}`} className="prose-link">
					{contrib.title}
				</Link>
			</h3>
			<p className="post-meta">{meta.join(" │ ")}</p>
		</article>
	);
}
