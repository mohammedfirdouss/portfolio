import Link from "next/link";
import { pageMetadata, siteShareImage } from "@/app/lib/metadata";

export const metadata = pageMetadata({
	title: "About",
	description:
		"Software engineer focused on cloud infrastructure and AI, building open source software.",
	path: "/about",
	image: siteShareImage,
});

const startHere = [
	{
		title: "PipeCD: Kubernetes Multi-Cluster Plugin",
		href: "/open-source/pipecd-kubernetes-multicluster-plugin",
		note: "Built most of the plugin as an LFX Mentee: 6 of its 8 deployment stages, across 30+ merged PRs.",
	},
	{
		title: "Kubernetes Multi-Cluster Plugin for PipeCD, Part 2",
		href: "/blog/pipecd-kubernetes-multi-cluster-plugin-part-2",
		note: "What came after the stages: per-cluster filtering, failure reporting, plan preview and drift detection, shown with real output from two clusters.",
	},
	{
		title: "BountyPay",
		href: "/projects/BountyPay",
		note: "Claude judges whether a merged PR really fixes a bounty, and code enforces the payout limits before PayPal pays.",
	},
	{
		title: "NetPulse",
		href: "/projects/Netpulse",
		note: "A Go network prober tested against injected faults. Its BGP lab cut failover after a silent link failure from 170s to 1.9s.",
	},
];

const hackathonWins = [
	{
		title:
			"Solana Students Africa Hackathon 2025: 1st place, Campus Tools track",
		note: "My team won the Campus Tools with Solana Pay track ($1,500) with Konnect, a campus marketplace where students pay each other through Solana Pay. The three-week Solana x AI Students Hack had five tracks and a $10,000 prize pool, with students from UNILAG, LASU, Babcock, Unilorin and Caleb. It ended at the Solana Students Africa Summit at the University of Lagos in October 2025.",
	},
	{
		title: "Festival of Change 2025 Ed-Tech Hackathon: 1st place",
		note: "Won the Ed-Tech Solutions Hackathon at Festival of Change '25, an education and technology festival. I took part remotely.",
	},
	{
		title: "ECX 5.0 HackX: 2nd place",
		note: "Placed 2nd out of more than 40 teams with Insurely, an insurance claims app for small businesses. HackX is the hackathon of the 5th Engineering Career Expo at the University of Lagos. We pitched as one of five finalist teams at the Grand Finale in August 2025.",
	},
];

export default function AboutPage() {
	return (
		<div>
			<h1 className="page-title">about</h1>

			<div className="measure-children text-[color:var(--fg)] space-y-4 text-pretty">
				<p>
					I&apos;m a software engineer working on cloud infrastructure and AI. I
					like new problems, mostly building software, pipelines and
					deployments. Lately I&apos;ve focused on agents: how they&apos;re
					built, deployed and kept reliable in production. I write when I have
					time, and my full work history is on the{" "}
					<Link href="/experience" className="prose-link">
						experience
					</Link>{" "}
					page.
				</p>
				<p>
					I mostly write Python, Go and TypeScript, and work day to day with
					Kubernetes, AWS, GCP and Terraform.
				</p>
				<p>
					From March to May 2026 I was a CNCF LFX Mentee, where I{" "}
					<Link
						href="/blog/pipecd-kubernetes-multi-cluster-plugin-lfx"
						className="prose-link"
					>
						built most of PipeCD&apos;s Kubernetes multi-cluster plugin
					</Link>
					. I&apos;m now a maintainer of PipeCD, and was an{" "}
					<a
						href="https://mentorship.lfx.linuxfoundation.org/project/a92ac5b3-b28c-4927-8e88-df0a6a8fa817"
						target="_blank"
						rel="noopener noreferrer"
						className="prose-link"
					>
						LFX Mentor for Term 3 of 2026
					</a>
					, guiding work on a PipeCD plugin for Headlamp, the Kubernetes UI. I
					also contribute to GitLab&apos;s AI Gateway and CLI.
				</p>
				<p>
					I like speaking at workshops, conferences and meetups, and I&apos;ve
					given{" "}
					<Link href="/talks" className="prose-link">
						talks
					</Link>{" "}
					on AWS services, serverless and more.
				</p>
			</div>

			<div className="border-t border-[color:var(--rule)] pt-12 mt-12">
				<h2 className="section-title section-title--flush">hackathons</h2>
				<ul className="mt-8">
					{hackathonWins.map((item) => (
						<li key={item.title} className="mb-6">
							<span className="text-lg text-[color:var(--fg)]">
								{item.title}
							</span>
							<p className="measure text-[color:var(--muted)] mt-1">
								{item.note}
							</p>
						</li>
					))}
				</ul>
			</div>

			<div className="border-t border-[color:var(--rule)] pt-12 mt-12">
				<h2 className="section-title section-title--flush">start here</h2>
				<ul className="mt-8">
					{startHere.map((item) => (
						<li key={item.href} className="mb-6">
							<Link href={item.href} className="prose-link text-lg">
								{item.title}
							</Link>
							<p className="measure text-[color:var(--muted)] mt-1">
								{item.note}
							</p>
						</li>
					))}
				</ul>
			</div>

			<div className="measure-children border-t border-[color:var(--rule)] pt-8 mt-8 text-[color:var(--fg)]">
				<p>
					If you want to get in touch, I&apos;m easiest to reach on{" "}
					<a
						href="https://www.linkedin.com/in/mohammedfirdousaraoye/"
						target="_blank"
						rel="noopener noreferrer"
						className="prose-link"
					>
						LinkedIn
					</a>{" "}
					or{" "}
					<a
						href="https://twitter.com/iamfirdouss"
						target="_blank"
						rel="noopener noreferrer"
						className="prose-link"
					>
						Twitter
					</a>
					. Code lives on{" "}
					<a
						href="https://github.com/mohammedfirdouss"
						target="_blank"
						rel="noopener noreferrer"
						className="prose-link"
					>
						GitHub
					</a>
					. You can also email me at{" "}
					<span className="whitespace-nowrap">
						mohammedfirdous682 [at] gmail [dot] com
					</span>
					.
				</p>
			</div>
		</div>
	);
}
