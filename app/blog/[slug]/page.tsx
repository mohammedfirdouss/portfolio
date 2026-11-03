import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/app/lib/metadata";
import { Mdx } from "@/app/components/mdx";
import { OutcomeProofBlock } from "@/app/components/outcome-proof-block";
import {
	TableOfContents,
	MobileTableOfContents,
} from "@/app/components/table-of-contents";
import { allBlogs } from "contentlayer/generated";
import Link from "next/link";
import { Fragment } from "react";
import { PostHeader, PostFooter } from "@/app/components/post-layout";
import { slugifyTag } from "@/app/lib/tags";
import { postLinks, relatedPosts } from "@/app/lib/posts";
import { ReadingProgress } from "@/app/components/reading-progress";
import { ReadingSettings } from "@/app/components/reading-settings";

type Props = {
	params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams(): Promise<{ slug: string }[]> {
	return allBlogs.map((blog) => ({
		slug: blog.slug,
	}));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params;
	const post = allBlogs.find((entry) => entry.slug === slug);
	if (!post) return {};
	return pageMetadata({
		title: post.title,
		description: post.description,
		path: `/blog/${slug}`,
		type: "article",
		publishedTime: post.publishedAt,
	});
}

export default async function PostPage({ params }: Props) {
	const { slug } = await params;
	const blog = allBlogs.find((post) => post.slug === slug);

	if (!blog) {
		notFound();
	}

	const wordCount = blog.body.raw.split(/\s+/).filter(Boolean).length;
	const readingTime = wordCount > 100 ? Math.ceil(wordCount / 200) : null;
	// Progress bar and back-to-top link only earn their place on long reads.
	const isLongRead = wordCount > 800;
	const related = relatedPosts(blog, allBlogs);

	// Only cycle through posts that actually live on this site — cross-posted
	// entries link out, so they don't belong in an on-site reading sequence.
	const internalPosts = allBlogs
		.filter((post) => !post.draft && !post.url && !post.externalUrl)
		.sort(
			(a, b) =>
				new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
		);
	const currentIndex = internalPosts.findIndex((post) => post.slug === slug);
	const newerPost = currentIndex > 0 ? internalPosts[currentIndex - 1] : null;
	const olderPost =
		currentIndex !== -1 && currentIndex < internalPosts.length - 1
			? internalPosts[currentIndex + 1]
			: null;

	return (
		<div className="reading-page">
			{isLongRead && <ReadingProgress />}
			<PostHeader
				title={blog.title}
				meta={[
					formatDate(blog.publishedAt),
					readingTime && `${readingTime} min read`,
					blog.tags && blog.tags.length > 0 && (
						<>
							{blog.tags.map((tag, i) => (
								<Fragment key={tag}>
									{i > 0 && ", "}
									<Link href={`/tags/${slugifyTag(tag)}`} className="prose-link">
										{tag}
									</Link>
								</Fragment>
							))}
						</>
					),
					postLinks(blog).length > 0 && (
						<>
							{postLinks(blog).map((link, i) => (
								<Fragment key={link.href}>
									{i > 0 && ", "}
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
						</>
					),
				]}
				actions={<ReadingSettings />}
			/>
			<OutcomeProofBlock
				outcomes={blog.outcomes}
				roleHighlights={blog.roleHighlights}
				proofLinks={blog.proofLinks}
			/>
			<MobileTableOfContents toc={blog.toc} />
			<div className="relative">
				<article>
					<Mdx code={blog.body.code} />
				</article>
				<aside className="hidden xl:block absolute top-0 right-full mr-8 w-48 2xl:mr-16 2xl:w-64">
					<div className="sticky top-24">
						<TableOfContents toc={blog.toc} />
					</div>
				</aside>
			</div>
			{isLongRead && (
				<p className="back-to-top">
					<a href="#top" className="prose-link">
						↑ back to top
					</a>
				</p>
			)}
			{related.length > 0 && (
				<section className="related-posts" aria-labelledby="related-posts">
					<h2 id="related-posts" className="section-title">
						related posts
					</h2>
					{related.map((post) => (
						<article key={post.slug}>
							<h3 className="post-title">
								{post.url ? (
									<a
										href={post.url}
										target="_blank"
										rel="noopener noreferrer"
										className="prose-link"
									>
										{post.title} ↗
									</a>
								) : (
									<Link href={`/blog/${post.slug}`} className="prose-link">
										{post.title}
									</Link>
								)}
							</h3>
							<p className="post-meta">{formatDate(post.publishedAt)}</p>
						</article>
					))}
				</section>
			)}
			<PostFooter
				previous={
					olderPost && { href: `/blog/${olderPost.slug}`, label: olderPost.title }
				}
				next={
					newerPost && { href: `/blog/${newerPost.slug}`, label: newerPost.title }
				}
			/>
		</div>
	);
}

function formatDate(date: string) {
	return new Date(date).toLocaleDateString("en-us", {
		timeZone: "UTC",
		year: "numeric",
		month: "long",
		day: "numeric",
	});
}
