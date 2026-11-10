import {
	defineDocumentType,
	defineNestedType,
	makeSource,
} from "contentlayer/source-files";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import GithubSlugger from "github-slugger";

function extractToc(raw) {
	const slugger = new GithubSlugger();
	const headings = [];
	let inCodeBlock = false;

	for (const line of raw.split("\n")) {
		if (/^```/.test(line.trim())) {
			inCodeBlock = !inCodeBlock;
			continue;
		}
		if (inCodeBlock) continue;

		const match = /^(#{2,3})\s+(.+)$/.exec(line);
		if (!match) continue;

		const value = match[2]
			.replace(/`([^`]+)`/g, "$1")
			.replace(/\*\*([^*]+)\*\*/g, "$1")
			.replace(/\*([^*]+)\*/g, "$1")
			// Only strip _emphasis_, not underscores inside names like K8S_SYNC.
			.replace(/(^|[^\w])_([^_]+)_(?![\w])/g, "$1$2")
			.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
			.trim();

		headings.push({
			value,
			depth: match[1].length,
			slug: slugger.slug(value),
		});
	}

	return headings;
}

/** @type {import('contentlayer/source-files').ComputedFields} */
const computedFields = {
	path: {
		type: "string",
		resolve: (doc) => `/${doc._raw.flattenedPath}`,
	},
	slug: {
		type: "string",
		resolve: (doc) => doc._raw.flattenedPath.split("/").slice(1).join("/"),
	},
};

// A headline number on a case study, e.g. { value: "1.9s", label: "BGP failover" }.
const Stat = defineNestedType(() => ({
	name: "Stat",
	fields: {
		value: { type: "string", required: true },
		label: { type: "string", required: true },
	},
}));

// A photo for an experience entry. Files live in public/photos/; a missing
// file renders as a marked slot in dev and is skipped in production.
const Photo = defineNestedType(() => ({
	name: "Photo",
	fields: {
		src: { type: "string", required: true },
		alt: { type: "string", required: true },
		caption: { type: "string" },
	},
}));

const ProofLink = defineNestedType(() => ({
	name: "ProofLink",
	fields: {
		label: { type: "string", required: true },
		href: { type: "string", required: true },
	},
}));

export const Project = defineDocumentType(() => ({
	name: "Project",
	filePathPattern: "./projects/**/*.mdx",
	contentType: "mdx",
	fields: {
		published: { type: "boolean" },
		featured: { type: "boolean" },
		title: { type: "string", required: true },
		description: { type: "string", required: true },
		date: { type: "date" },
		externalUrl: { type: "string" },
		repository: { type: "string" },
		banner: { type: "string" },
		screenshot: { type: "string" },
		// One line with a concrete result, shown under the title in the
		// homepage's "selected work" list.
		highlight: { type: "string" },
		stats: { type: "list", of: Stat },
		// Who built it, shown in the page header, e.g. "Solo, end to end".
		role: { type: "string" },
		// Short problem statement shown first on the project page.
		problem: { type: "string" },
		outcomes: { type: "list", of: { type: "string" } },
		roleHighlights: { type: "list", of: { type: "string" } },
		proofLinks: {
			type: "list",
			of: ProofLink,
		},
	},
	computedFields,
}));

export const OpenSource = defineDocumentType(() => ({
	name: "OpenSource",
	filePathPattern: "./open-source/**/*.mdx",
	contentType: "mdx",
	fields: {
		title: { type: "string", required: true },
		summary: { type: "string" },
		date: { type: "date" },
		url: { type: "string" },
		repository: { type: "string" },
		published: { type: "boolean" },
		project: { type: "string" },
		featured: { type: "boolean" },
		highlight: { type: "string" },
		stats: { type: "list", of: Stat },
		outcomes: { type: "list", of: { type: "string" } },
		roleHighlights: { type: "list", of: { type: "string" } },
		proofLinks: {
			type: "list",
			of: ProofLink,
		},
	},
	computedFields,
}));

export const Diagram = defineDocumentType(() => ({
	name: "Diagram",
	filePathPattern: "./diagrams/**/*.mdx",
	contentType: "mdx",
	fields: {
		title: { type: "string", required: true },
		summary: { type: "string" },
		date: { type: "date" },
		url: { type: "string" },
		repository: { type: "string" },
		published: { type: "boolean" },
		screenshot: { type: "string" },
	},
	computedFields,
}));

export const Experience = defineDocumentType(() => ({
	name: "Experience",
	filePathPattern: "./experience/**/*.mdx",
	contentType: "mdx",
	fields: {
		role: { type: "string", required: true },
		company: { type: "string", required: true },
		companyUrl: { type: "string" },
		startDate: { type: "date", required: true },
		endDate: { type: "date" },
		location: { type: "string" },
		description: { type: "string", required: true },
		photos: { type: "list", of: Photo },
		// Small square company logo in public/, e.g. "/logos/swype.jpeg".
		logo: { type: "string" },
	},
	computedFields,
}));

export const Changelog = defineDocumentType(() => ({
	name: "Changelog",
	filePathPattern: "./changelog/**/*.mdx",
	contentType: "mdx",
	fields: {
		title: { type: "string", required: true },
		date: { type: "date", required: true },
		summary: { type: "string", required: true },
		image: { type: "string" },
	},
	computedFields,
}));

export const Talk = defineDocumentType(() => ({
	name: "Talk",
	filePathPattern: "./talks/**/*.mdx",
	contentType: "mdx",
	fields: {
		title: { type: "string", required: true },
		event: { type: "string", required: true },
		date: { type: "date", required: true },
		url: { type: "string" },
		topic: { type: "string" },
		published: { type: "boolean" },
		summary: { type: "string" },
		outcomes: { type: "list", of: { type: "string" } },
		roleHighlights: { type: "list", of: { type: "string" } },
		proofLinks: {
			type: "list",
			of: ProofLink,
		},
	},
	computedFields,
}));

export const Certification = defineDocumentType(() => ({
	name: "Certification",
	filePathPattern: "./certifications/**/*.mdx",
	contentType: "mdx",
	fields: {
		title: { type: "string", required: true },
		organization: { type: "string", required: true },
		date: { type: "date", required: true },
		credentialId: { type: "string" },
		credentialUrl: { type: "string" },
		image: { type: "string" },
	},
	computedFields,
}));

export const Blog = defineDocumentType(() => ({
	name: "Blog",
	filePathPattern: "./blog/**/*.mdx",
	contentType: "mdx",
	fields: {
		title: { type: "string", required: true },
		description: { type: "string", required: true },
		publishedAt: { type: "date", required: true },
		url: { type: "string" },
		externalUrl: { type: "string" },
		source: { type: "string" },
		draft: { type: "boolean" },
		featured: { type: "boolean" },
		tags: { type: "list", of: { type: "string" } },
		// Threads where the post was discussed (Hacker News, LinkedIn, ...).
		discussions: { type: "list", of: ProofLink },
		outcomes: { type: "list", of: { type: "string" } },
		roleHighlights: { type: "list", of: { type: "string" } },
		proofLinks: {
			type: "list",
			of: ProofLink,
		},
	},
	computedFields: {
		...computedFields,
		toc: {
			type: "json",
			resolve: (doc) => extractToc(doc.body.raw),
		},
	},
}));

export default makeSource({
	contentDirPath: "./content",
	// The "contentlayer/generated" path alias resolves without a tsconfig
	// baseUrl under "moduleResolution": "bundler", so the warning is noise.
	disableImportAliasWarning: true,
	documentTypes: [
		Project,
		OpenSource,
		Diagram,
		Talk,
		Blog,
		Experience,
		Changelog,
		Certification,
	],
	mdx: {
		// Always emit production JSX. Dev-mode output calls jsxDEV, which
		// crashes under React 19 when next-contentlayer renders it, and the
		// cached result then breaks `next build` too.
		mdxOptions: (options) => ({ ...options, development: false }),
		remarkPlugins: [remarkGfm],
		rehypePlugins: [
			rehypeSlug,
			[
				rehypePrettyCode,
				{
					theme: "github-dark",
					onVisitLine(node) {
						// Prevent lines from collapsing in `display: grid` mode, and allow empty
						// lines to be copy/pasted
						if (node.children.length === 0) {
							node.children = [{ type: "text", value: " " }];
						}
					},
					onVisitHighlightedLine(node) {
						node.properties.className.push("line--highlighted");
					},
					onVisitHighlightedWord(node) {
						node.properties.className = ["word--highlighted"];
					},
				},
			],
			[
				rehypeAutolinkHeadings,
				{
					properties: {
						className: ["subheading-anchor"],
						ariaLabel: "Link to section",
					},
				},
			],
		],
	},
});
