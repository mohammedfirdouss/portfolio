"use client";

import Link from "next/link";
import { useState, useRef } from "react";
import type { Project } from "contentlayer/generated";
import { formatShortMonth } from "@/app/components/entry-list";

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
			<ul className="entry-list">
				{projects.map((project) => (
					<li
						key={project.slug}
						className="entry-row"
						onMouseEnter={() => setHoveredSlug(project.slug)}
						onMouseLeave={() => setHoveredSlug(null)}
					>
						<Link
							href={`/projects/${project.slug}`}
							className="entry-row__link"
						>
							<span className="entry-row__main">
								<span className="entry-row__title">{project.title}</span>
								{project.description && (
									<span className="entry-row__note">{project.description}</span>
								)}
							</span>
							{project.date && (
								<span className="meta-date">
									{formatShortMonth(project.date)}
								</span>
							)}
						</Link>
					</li>
				))}
			</ul>

			<div
				className={`fixed z-50 pointer-events-none transition-all duration-200 ${
					hovered ? "opacity-100 scale-100" : "opacity-0 scale-95"
				}`}
				style={{ left: mousePos.x + 24, top: mousePos.y - 80 }}
			>
				{preview?.banner ? (
					<img
						src={preview.banner}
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
