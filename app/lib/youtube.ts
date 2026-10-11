export function getYoutubeEmbedId(url: string): string | null {
	let parsed: URL;
	try {
		parsed = new URL(url);
	} catch {
		return null;
	}

	const host = parsed.hostname.replace(/^www\./, "");

	if (host === "youtu.be") {
		return parsed.pathname.slice(1) || null;
	}

	if (host === "youtube.com" || host === "m.youtube.com") {
		if (parsed.pathname === "/watch") {
			return parsed.searchParams.get("v");
		}
		const liveMatch = parsed.pathname.match(/^\/live\/([^/]+)/);
		if (liveMatch) return liveMatch[1];
		const embedMatch = parsed.pathname.match(/^\/embed\/([^/]+)/);
		if (embedMatch) return embedMatch[1];
	}

	return null;
}

export function getYoutubeStartSeconds(url: string): number | null {
	let parsed: URL;
	try {
		parsed = new URL(url);
	} catch {
		return null;
	}

	const t = parsed.searchParams.get("t") ?? parsed.searchParams.get("start");
	if (!t) return null;

	if (/^\d+s?$/.test(t)) return Number.parseInt(t, 10);

	const match = t.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);
	if (!match) return null;
	const [, h = "0", m = "0", s = "0"] = match;
	const seconds = Number(h) * 3600 + Number(m) * 60 + Number(s);
	return seconds > 0 ? seconds : null;
}
