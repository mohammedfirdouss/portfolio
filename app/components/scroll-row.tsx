"use client";

import { useEffect, useRef, useState } from "react";

// Horizontal, swipeable row with ← → buttons. The items are ordinary links,
// so keyboard users can Tab through them and the row scrolls to follow focus.
export function ScrollRow({
	label,
	children,
}: {
	label: string;
	children: React.ReactNode;
}) {
	const list = useRef<HTMLUListElement>(null);
	const [edges, setEdges] = useState({ start: true, end: false });

	useEffect(() => {
		const el = list.current;
		if (!el) return;
		const update = () =>
			setEdges({
				start: el.scrollLeft <= 4,
				end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
			});
		update();
		el.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update);
		return () => {
			el.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
		};
	}, []);

	function step(direction: 1 | -1) {
		const el = list.current;
		const card = el?.querySelector("li");
		if (!el || !card) return;
		el.scrollBy({
			left: direction * (card.clientWidth + 16),
			behavior: "smooth",
		});
	}

	return (
		<div className="scroll-row">
			<div className="scroll-row__controls">
				<button
					type="button"
					className="scroll-row__button"
					onClick={() => step(-1)}
					disabled={edges.start}
					aria-label={`Previous ${label}`}
				>
					←
				</button>
				<button
					type="button"
					className="scroll-row__button"
					onClick={() => step(1)}
					disabled={edges.end}
					aria-label={`Next ${label}`}
				>
					→
				</button>
			</div>
			<ul ref={list} className="scroll-row__list" aria-label={label}>
				{children}
			</ul>
		</div>
	);
}
