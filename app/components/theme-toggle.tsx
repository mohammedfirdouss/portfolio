"use client";

import { useEffect, useState } from "react";

type Theme = "auto" | "dark" | "light";

const order: Theme[] = ["auto", "dark", "light"];
// Must match the key read by the inline script in app/layout.tsx.
const storageKey = "theme";

// Cycles auto → dark → light. "auto" removes data-theme so the
// prefers-color-scheme block in global.css takes over again.
export function ThemeToggle() {
	const [theme, setTheme] = useState<Theme>("auto");

	useEffect(() => {
		const current = document.documentElement.dataset.theme;
		if (current === "dark" || current === "light") setTheme(current);
	}, []);

	function cycle() {
		const next = order[(order.indexOf(theme) + 1) % order.length];
		const root = document.documentElement;
		if (next === "auto") root.removeAttribute("data-theme");
		else root.dataset.theme = next;
		try {
			if (next === "auto") localStorage.removeItem(storageKey);
			else localStorage.setItem(storageKey, next);
		} catch {
			// Storage blocked (private mode etc.): the choice lasts this page only.
		}
		setTheme(next);
	}

	return (
		<button
			type="button"
			onClick={cycle}
			className="link-button"
			aria-label={`theme: ${theme}, switch theme`}
		>
			theme: {theme}
		</button>
	);
}
