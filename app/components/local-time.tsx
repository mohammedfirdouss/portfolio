"use client";

import { useEffect, useState } from "react";

// " │ HH:MM" in `timeZone`, for the footer. Renders nothing until mounted, so the static
// HTML (built hours earlier) never shows a stale time.
export function LocalTime({ timeZone }: { timeZone: string }) {
	const [now, setNow] = useState<Date | null>(null);

	useEffect(() => {
		setNow(new Date());
		const id = setInterval(() => setNow(new Date()), 30_000);
		return () => clearInterval(id);
	}, []);

	if (!now) return null;

	return (
		<>
			<span aria-hidden="true"> │ </span>
			<time dateTime={now.toISOString()}>
				{now.toLocaleTimeString("en-gb", {
					timeZone,
					hour: "2-digit",
					minute: "2-digit",
				})}
			</time>
		</>
	);
}
