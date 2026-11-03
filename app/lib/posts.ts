import type { Blog } from "contentlayer/generated";
import { slugifyTag } from "./tags";

export type ExternalLink = { label: string; href: string };

/**
 * Off-site links for a post, shown after its tags: where the full article
 * lives (`source` + `url`), then any threads it was discussed in.
 */
export function postLinks(post: Blog): ExternalLink[] {
	const links: ExternalLink[] = [];
	if (post.url && post.source) {
		links.push({ label: post.source, href: post.url });
	}
	for (const d of post.discussions ?? []) {
		links.push({ label: d.label, href: d.href });
	}
	return links;
}

/**
 * Up to `limit` other published posts that share a tag with `post`, most
 * shared tags first, newest first on a tie.
 */
export function relatedPosts(post: Blog, all: Blog[], limit = 3): Blog[] {
	const tags = new Set((post.tags ?? []).map(slugifyTag));
	if (tags.size === 0) return [];
	return all
		.filter((other) => other.slug !== post.slug && !other.draft)
		.map((other) => ({
			other,
			shared: (other.tags ?? []).filter((tag) => tags.has(slugifyTag(tag)))
				.length,
		}))
		.filter(({ shared }) => shared > 0)
		.sort(
			(a, b) =>
				b.shared - a.shared ||
				new Date(b.other.publishedAt).getTime() -
					new Date(a.other.publishedAt).getTime(),
		)
		.slice(0, limit)
		.map(({ other }) => other);
}
