"use client";

import { useState } from "react";

type Props = {
	id: string;
	title: string;
	start?: number | null;
};

export function YoutubeEmbed({ id, title, start }: Props) {
	const [playing, setPlaying] = useState(false);

	if (playing) {
		const params = new URLSearchParams({ autoplay: "1" });
		if (start) params.set("start", String(start));

		return (
			<div className="relative w-full aspect-video overflow-hidden">
				<iframe
					src={`https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`}
					title={title}
					className="absolute inset-0 w-full h-full"
					allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
					allowFullScreen
					loading="lazy"
				/>
			</div>
		);
	}

	return (
		<div className="relative w-full aspect-video overflow-hidden bg-[var(--rule)]">
			<img
				src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
				alt={title}
				loading="lazy"
				decoding="async"
				className="absolute inset-0 w-full h-full object-cover"
			/>
			<button
				type="button"
				onClick={() => setPlaying(true)}
				aria-label={`Play video: ${title}`}
				className="group absolute inset-0 flex items-center justify-center cursor-pointer focus-visible:outline-none"
			>
				<span
					aria-hidden="true"
					className="flex items-center justify-center w-16 h-16 rounded-full bg-[var(--link)] text-[var(--bg)] shadow-lg opacity-90 transition duration-150 group-hover:opacity-100 group-hover:scale-110 group-focus-visible:opacity-100 group-focus-visible:scale-110 group-focus-visible:ring-2 group-focus-visible:ring-[var(--fg)] group-focus-visible:ring-offset-2"
				>
					<svg viewBox="0 0 24 24" className="w-7 h-7 ml-1" fill="currentColor">
						<path d="M8 5v14l11-7z" />
					</svg>
				</span>
			</button>
		</div>
	);
}
