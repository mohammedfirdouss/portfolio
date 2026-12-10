"use client";

import { useEffect, useRef, useState } from "react";
import { siteLocation } from "@/app/lib/site";

// Minutes that the site's time zone is ahead of the visitor's clock, worked
// out from the two wall-clock readings so it follows daylight saving.
function minutesAhead(now: Date) {
	const there = new Date(
		now.toLocaleString("en-US", { timeZone: siteLocation.timeZone }),
	);
	const here = new Date(now.toLocaleString("en-US"));
	return Math.round((there.getTime() - here.getTime()) / 60_000);
}

function describeGap(minutes: number) {
	if (minutes === 0) return "the same time as you";
	const abs = Math.abs(minutes);
	const hours = Math.floor(abs / 60);
	const rest = abs % 60;
	const amount = [hours && `${hours}h`, rest && `${rest}m`]
		.filter(Boolean)
		.join(" ");
	return `${amount} ${minutes > 0 ? "ahead of" : "behind"} you`;
}

/** "It's 15:22 where I am, 6h ahead of you." Rendered only in the browser,
    because the build can't know the visitor's clock. */
export function TimeGap() {
	const [now, setNow] = useState<Date | null>(null);

	useEffect(() => {
		setNow(new Date());
		const timer = setInterval(() => setNow(new Date()), 30_000);
		return () => clearInterval(timer);
	}, []);

	if (!now) return null;

	const time = now.toLocaleTimeString("en-GB", {
		timeZone: siteLocation.timeZone,
		hour: "2-digit",
		minute: "2-digit",
	});

	return (
		<p className="post-meta mt-3">
			It&apos;s {time} where I am, {describeGap(minutesAhead(now))}.
		</p>
	);
}

// Kept in pieces and joined on click, so the full address never appears in
// the page source for scrapers to collect.
const ADDRESS_PARTS = ["mohammedfirdous682", "gmail", "com"];

export function CopyEmail() {
	const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
	const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

	useEffect(() => () => clearTimeout(reset.current), []);

	async function copy() {
		const [user, domain, tld] = ADDRESS_PARTS;
		try {
			await navigator.clipboard.writeText(`${user}@${domain}.${tld}`);
			setStatus("copied");
		} catch {
			setStatus("failed");
		}
		clearTimeout(reset.current);
		reset.current = setTimeout(() => setStatus("idle"), 2000);
	}

	return (
		<button type="button" className="link-button" onClick={copy}>
			<span aria-live="polite">
				{status === "copied"
					? "copied"
					: status === "failed"
						? "couldn't copy"
						: "copy email"}
			</span>
		</button>
	);
}
