import { notFound } from "next/navigation";
import Link from "next/link";
import { Fragment } from "react";
import { getTagIndex, slugifyTag } from "@/app/lib/tags";
import { postLinks } from "@/app/lib/posts";
import { pageMetadata, siteShareImage } from "@/app/lib/metadata";
import type { Metadata } from "next";

type Props = {
	params: Promise<{ tag: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams(): Promise<{ tag: string }[]> {
	return [...getTagIndex().keys()].map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { tag } = await params;
	const entry = getTagIndex().get(tag);
	if (!entry) return {};
	return pageMetadata({
		title: `Posts tagged ${entry.label}`,
		description: `Blog posts about ${entry.label}.`,
		path: `/tags/${tag}`,
		image: siteShareImage,
	});
}

export default async function TagPage({ params }: Props) {
	const { tag } = await params;
	const entry = getTagIndex().get(tag);

	if (!entry) {
		notFound();
	}

	const posts = [...entry.posts].sort(
		(a, b) =>
			new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
	);

	return (
		<div>
			<div className="mb-6">
				<Link
					href="/tags"
					className="text-sm text-[color:var(--muted)] transition-colors"
				>
					← tags
				</Link>
			</div>
			<h1 className="page-title">{entry.label}</h1>
			{posts.map((post) => {
				const isExternal = !!post.url;
				const href = post.url || `/blog/${post.slug}`;
				return (
					<article key={post.slug}>
						<h2 className="post-title">
							{isExternal ? (
								<a
									href={href}
									target="_blank"
									rel="noopener noreferrer"
									className="prose-link"
								>
									{post.title} ↗
								</a>
							) : (
								<Link href={href} className="prose-link">
									{post.title}
								</Link>
							)}
						</h2>
						{post.description && (
							<p className="measure mb-[0.4375rem]">{post.description}</p>
						)}
						<p className="post-meta">
							{new Date(post.publishedAt).toLocaleDateString("en-us", {
								timeZone: "UTC",
								year: "numeric",
								month: "long",
								day: "numeric",
							})}
							{post.tags && post.tags.length > 0 && " │ "}
							{post.tags?.map((t, i) => (
								<Fragment key={t}>
									{i > 0 && ", "}
									<Link href={`/tags/${slugifyTag(t)}`} className="prose-link">
										{t}
									</Link>
								</Fragment>
							))}
							{postLinks(post).map((link, i) => (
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
				);
			})}
		</div>
	);
}
