export const siteUrl =
	process.env.NEXT_PUBLIC_SITE_URL || "https://mohammedfirdous.fyi";

// Where the "subscribe" nav link goes. Set this to your newsletter's signup
// page (e.g. "https://buttondown.com/<name>") once you have one; until then
// the link falls back to the RSS feed.
export const newsletterUrl: string | null = null;

// Shown in the footer with the current local time. `timeZone` is an IANA
// zone name; `label` is what readers see.
export const siteLocation = {
	label: "Lagos, UTC+1",
	timeZone: "Africa/Lagos",
};
