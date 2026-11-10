"use client";

import Link from "next/link";
import { useState, useRef } from "react";
import type { Project } from "contentlayer/generated";
import { withBasePath } from "@/app/lib/asset-path";
import { formatMonth, repositoryUrl } from "@/app/components/post-layout";

export function ProjectList({ projects }: { projects: Project[] }) {
	const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
	const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
	const lastProjectRef = useRef<Project | null>(null);

	const hovered = projects.find((p) => p.slug === hoveredSlug) ?? null;
	if (hovered) lastProjectRef.current = hovered;
	const preview = hovered ?? lastProjectRef.current;

	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: only tracks the pointer for the decorative hover preview
		<div onMouseMove={(e) => setMousePos({ x: e.clientX, y: e.clientY })}>
			{projects.map((project) => (
				<article
					key={project.slug}
					onMouseEnter={() => setHoveredSlug(project.slug)}
					onMouseLeave={() => setHoveredSlug(null)}
				>
					<h3 className="post-title">
						<Link href={`/projects/${project.slug}`} className="prose-link">
							{project.title}
						</Link>
					</h3>
					{project.description && (
						<p className="mb-[0.4375rem]">{project.description}</p>
					)}
					<p className="post-meta">
						{project.date && formatMonth(project.date)}
						{project.repository && (
							<>
								{project.date && " │ "}
								<a
									href={repositoryUrl(project.repository)}
									target="_blank"
									rel="noopener noreferrer"
									className="prose-link"
								>
									source ↗
								</a>
							</>
						)}
					</p>
				</article>
			))}

			<div
				className={`fixed z-50 pointer-events-none transition-all duration-200 ${
					hovered ? "opacity-100 scale-100" : "opacity-0 scale-95"
				}`}
				style={{ left: mousePos.x + 24, top: mousePos.y - 80 }}
			>
				{preview?.banner ? (
					<img
						src={withBasePath(preview.banner)}
						alt={preview.title}
						className="w-72 h-44 object-cover rounded-xl shadow-xl border border-[color:var(--rule)]"
					/>
				) : preview ? (
					<div className="w-64 rounded shadow-xl border border-[color:var(--rule)] bg-[color:var(--bg)] p-4">
						<p className="text-sm font-semibold text-[color:var(--fg)]">
							{preview.title}
						</p>
						<p className="text-xs text-[color:var(--muted)] mt-1 line-clamp-3">
							{preview.description}
						</p>
					</div>
				) : null}
			</div>
		</div>
	);
}
