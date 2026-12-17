import Link from "next/link";
import { footerLinks } from "./navigation-links";
import { SearchTrigger } from "./search-trigger";
import { ThemeToggle } from "./theme-toggle";
import { LocalTime } from "./local-time";
import { siteLocation } from "../lib/site";

const socialLinks = [
	{
		text: "github",
		href: "https://github.com/mohammedfirdouss",
	},
	{
		text: "gitlab",
		href: "https://gitlab.com/mohammedfirdouss",
	},
	{
		text: "hugging face",
		href: "https://huggingface.co/mohammedfirdouss",
	},
	{
		text: "linkedin",
		href: "https://www.linkedin.com/in/mohammedfirdousaraoye/",
	},
	{
		text: "twitter",
		href: "https://twitter.com/iamfirdouss",
	},
];

export default function Footer() {
	return (
		<footer className="site-footer">
			<hr />
			<p className="site-footer__links">
				{socialLinks.map((link) => (
					<a
						key={link.text}
						href={link.href}
						target="_blank"
						rel="noopener noreferrer"
					>
						{link.text}
					</a>
				))}
			</p>
			<p className="site-footer__links">
				{footerLinks.map((link) =>
					// The feed is a file, not a page: a plain link stops Next from
					// trying (and failing) to prefetch it as a route.
					link.href.endsWith(".xml") ? (
						<a key={link.href} href={link.href}>
							{link.name}
						</a>
					) : (
						<Link key={link.href} href={link.href}>
							{link.name}
						</Link>
					),
				)}
				<SearchTrigger />
				<ThemeToggle />
			</p>
			<p className="site-footer__meta">
				{siteLocation.label}
				<LocalTime timeZone={siteLocation.timeZone} />
			</p>
		</footer>
	);
}
