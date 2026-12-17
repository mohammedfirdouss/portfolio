// Case-study building blocks for the "field notes" layout. All server
// components: they render at build time and ship no JS.
import fs from "node:fs";
import path from "node:path";
import { publicImageSize } from "@/app/lib/image-size";

type Stat = { value: string; label: string };

/** Big headline numbers under a case study's title. */
export function StatRow({ stats }: { stats?: Stat[] }) {
	if (!stats || stats.length === 0) return null;
	return (
		<dl className="stat-row">
			{stats.map((stat) => (
				<div key={stat.label} className="stat">
					<dt className="stat__label">{stat.label}</dt>
					<dd className="stat__value">{stat.value}</dd>
				</div>
			))}
		</dl>
	);
}

/**
 * A margin note. Sits in the right-hand gutter on wide screens and inline,
 * as a ruled aside, on narrow ones. Use in MDX: <Note>text</Note>.
 */
export function Note({ children }: { children: React.ReactNode }) {
	return (
		<aside className="margin-note">
			<span className="margin-note__mark" aria-hidden="true">
				※
			</span>
			{children}
		</aside>
	);
}

const isDev = process.env.NODE_ENV === "development";

function existsInPublic(src: string) {
	if (/^(https?:)?\/\//.test(src)) return true;
	return fs.existsSync(path.join(process.cwd(), "public", src));
}

/**
 * A captioned image.
 * If the file isn't in public/ yet it renders a marked slot in dev, saying
 * which photo goes there, and nothing at all in production.
 * Use in MDX: <Figure src="/photos/x.jpg" alt="..." caption="..." />
 */
export function Figure({
	src,
	alt,
	caption,
}: {
	src: string;
	alt: string;
	caption?: string;
}) {
	const className = "field-figure";

	if (!existsInPublic(src)) {
		if (!isDev) return null;
		return (
			<figure className={`${className} field-figure--missing`}>
				<div className="photo-slot">
					<span>Photo needed</span>
					<strong>{alt}</strong>
					<code>public{src}</code>
				</div>
				{caption && <figcaption>{caption}</figcaption>}
			</figure>
		);
	}

	return (
		<figure className={className}>
			<img src={src} alt={alt} loading="lazy" {...publicImageSize(src)} />
			{caption && <figcaption>{caption}</figcaption>}
		</figure>
	);
}

type Photo = { src: string; alt: string; caption?: string };

/** A row of photos, e.g. under an experience entry. Missing files: see Figure. */
export function PhotoStrip({ photos }: { photos?: Photo[] }) {
	const shown = (photos ?? []).filter((p) => isDev || existsInPublic(p.src));
	if (shown.length === 0) return null;
	return (
		<div className="photo-strip">
			{shown.map((photo) => (
				<Figure key={photo.src} {...photo} />
			))}
		</div>
	);
}

/** Round portrait for the homepage. Hidden in production until the file exists. */
export function Portrait({ src, alt }: { src: string; alt: string }) {
	if (!existsInPublic(src)) {
		if (!isDev) return null;
		return (
			<div
				className="portrait portrait--missing"
				title={`Photo needed: public${src}`}
			>
				photo
			</div>
		);
	}
	return <img src={src} alt={alt} className="portrait" />;
}
