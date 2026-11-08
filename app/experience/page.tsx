import { allExperiences } from "contentlayer/generated";
import { Mdx } from "@/app/components/mdx";
import { PhotoStrip } from "@/app/components/field-notes";
import { withBasePath } from "@/app/lib/asset-path";

export const metadata = {
	title: "Experience",
	description:
		"Where I've worked, current roles first: open source maintenance, backend engineering, teaching and contract work.",
};

export default function ExperiencePage() {
	// Current roles first, then by when they ended, then by when they started.
	const time = (d?: string) => (d ? new Date(d).getTime() : Date.now());
	const experiences = [...allExperiences].sort(
		(a, b) =>
			time(b.endDate) - time(a.endDate) ||
			time(b.startDate) - time(a.startDate),
	);

	return (
		<div>
			<h1 className="page-title">experience</h1>
			<p className="mb-7">
				Where I&apos;ve worked, current roles first.
			</p>
			<hr />
			<div>
				{experiences.map((exp) => {
					const start = new Date(exp.startDate).toLocaleDateString("en-us", {
						timeZone: "UTC",
						year: "numeric",
						month: "short",
					});
					const end = exp.endDate
						? new Date(exp.endDate).toLocaleDateString("en-us", {
								timeZone: "UTC",
								year: "numeric",
								month: "short",
						  })
						: "Present";

					return (
						<section key={exp.slug} className="mb-7">
							<h2 className="post-title">
								{exp.role}
							</h2>
							<p className="post-meta !mb-0">
								{exp.logo && (
									// eslint-disable-next-line @next/next/no-img-element
									<img src={withBasePath(exp.logo)} alt="" className="company-logo" />
								)}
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
								{exp.location && <span> · {exp.location}</span>}
							</p>
							<p className="post-meta">
								{start} – {end}
							</p>
							<p className="mb-4">{exp.description}</p>
							<PhotoStrip photos={exp.photos} />
							{exp.body?.code && (
								<div>
									<Mdx code={exp.body.code} />
								</div>
							)}
							<hr />
						</section>
					);
				})}
			</div>
		</div>
	);
}
