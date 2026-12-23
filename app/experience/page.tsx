import { allExperiences } from "contentlayer/generated";
import { Mdx } from "@/app/components/mdx";
import { CompanyLogo, formatSpan } from "@/app/components/entry-list";
import { PhotoStrip } from "@/app/components/field-notes";
import { pageMetadata, siteShareImage } from "@/app/lib/metadata";

export const metadata = pageMetadata({
	title: "Experience",
	description:
		"Where I've worked, current roles first: open source maintenance, backend engineering, teaching and contract work.",
	path: "/experience",
	image: siteShareImage,
});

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
			<p className="measure mb-7">
				Where I&apos;ve worked, current roles first.
			</p>
			<div>
				{experiences.map((exp) => {
					return (
						<section key={exp.slug} className="mb-14 last:mb-0">
							<div className="experience-row">
								<h2 className="post-title">{exp.role}</h2>
								<span className="meta-date">
									{formatSpan(exp.startDate, exp.endDate)}
								</span>
							</div>
							<p className="post-meta">
								<CompanyLogo src={exp.logo} />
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
							<p className="measure mb-4">{exp.description}</p>
							<PhotoStrip photos={exp.photos} />
							{exp.body?.code && (
								<div>
									<Mdx code={exp.body.code} />
								</div>
							)}
						</section>
					);
				})}
			</div>
		</div>
	);
}
