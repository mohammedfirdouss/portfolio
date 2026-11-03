"use client";

import { useEffect, useRef } from "react";

// Thin bar along the top of the viewport showing how far down the page the
// reader is. Writes the transform straight to the DOM so scrolling never
// re-renders React.
export function ReadingProgress() {
	const bar = useRef<HTMLDivElement>(null);

	useEffect(() => {
		let frame = 0;
		function update() {
			frame = 0;
			const el = document.documentElement;
			const max = el.scrollHeight - el.clientHeight;
			const progress = max > 0 ? Math.min(1, el.scrollTop / max) : 0;
			if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
		}
		function onScroll() {
			if (!frame) frame = requestAnimationFrame(update);
		}
		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll, { passive: true });
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
		};
	}, []);

	return (
		<div className="reading-progress" aria-hidden="true">
			<div ref={bar} className="reading-progress__bar" />
		</div>
	);
}
