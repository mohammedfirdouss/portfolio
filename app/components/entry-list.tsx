import Link from "next/link";
import { CoverArt } from "./cover-art";

export type RowEntry = {
	key: string;
	title: string;
	href: string;
	/** Already formatted, e.g. "Nov 2026". */
	date?: string;
	/** Muted line under the title. */
	note?: string;
};

/** One clickable row: title (and note) on the left, date on the right. */
function EntryRow({ entry }: { entry: RowEntry }) {
	return (
		<li className="entry-row">
			<Link href={entry.href} className="entry-row__link">
				<span className="entry-row__main">
					<span className="entry-row__title">{entry.title}</span>
					{entry.note && <span className="entry-row__note">{entry.note}</span>}
				</span>
				{entry.date && <span className="meta-date">{entry.date}</span>}
			</Link>
		</li>
	);
}

export function EntryList({ entries }: { entries: RowEntry[] }) {
	return (
		//: Safari drops list semantics when list-style is none.
		<ul className="entry-list">
			{entries.map((entry) => (
				<EntryRow key={entry.key} entry={entry} />
			))}
		</ul>
	);
}

export type CardEntry = {
	key: string;
	title: string;
	href: string;
	kind?: string;
	year?: string;
	stat?: { value: string; label: string };
	summary?: string;
};

/** Cover art, title and one headline number. Used in the homepage work row
    and the featured grid on /projects. */
export function WorkCard({ entry }: { entry: CardEntry }) {
	return (
		<li className="work-card">
			<Link href={entry.href} className="work-card__link">
				<CoverArt
					seed={entry.key}
					label={entry.year}
					className="work-card__art"
				/>
				<span className="work-card__body">
					{entry.kind && <span className="work-card__kind">{entry.kind}</span>}
					<span className="work-card__title">{entry.title}</span>
					{entry.stat ? (
						<span className="work-card__stat">
							<strong>{entry.stat.value}</strong> {entry.stat.label}
						</span>
					) : (
						<span className="work-card__summary">{entry.summary}</span>
					)}
				</span>
			</Link>
		</li>
	);
}

const shortDate = (date: string, day: boolean) =>
	new Date(date).toLocaleDateString("en-us", {
		timeZone: "UTC",
		year: "numeric",
		month: "short",
		day: day ? "numeric" : undefined,
	});

export const formatShortMonth = (date: string) => shortDate(date, false);
export const formatShortDay = (date: string) => shortDate(date, true);

/** "Jun 2026 – Present" */
export function formatSpan(start: string, end?: string) {
	return `${formatShortMonth(start)} – ${end ? formatShortMonth(end) : "Present"}`;
}

/** Company logo tile, or a blank tile so rows without a logo still line up. */
export function CompanyLogo({ src }: { src?: string }) {
	return src ? (
		<img src={src} alt="" className="company-logo" />
	) : (
		<span className="company-logo company-logo--blank" aria-hidden="true" />
	);
}
