import { allOpenSources, type OpenSource } from "contentlayer/generated";
import {
	EntryList,
	formatShortMonth,
	type RowEntry,
} from "@/app/components/entry-list";
import { pageMetadata, siteShareImage } from "@/app/lib/metadata";

export const metadata = pageMetadata({
	title: "Open Source",
	description:
		"I'm a maintainer of PipeCD, a CNCF project, and also contribute to GitLab: features, fixes and docs.",
	path: "/open-source",
	image: siteShareImage,
});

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
					<EntryList entries={featured.map(toRow)} />
					<hr />
				</section>
			)}

			{rest.length > 0 && (
				<section>
					<h2 className="section-title">archive</h2>
					<p className="post-meta">
						Smaller fixes, docs and earlier contributions.
					</p>
					<EntryList entries={rest.map(toRow)} />
				</section>
			)}
		</div>
	);
}

function toRow(contrib: OpenSource): RowEntry {
	return {
		key: contrib.slug,
		title: contrib.title,
		href: `/open-source/${contrib.slug}`,
		date: contrib.date && formatShortMonth(contrib.date),
		note: contrib.project,
	};
}
