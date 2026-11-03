"use client";

import { useEffect, useState } from "react";

// Must match the key read by the inline script in app/layout.tsx.
const storageKey = "dyslexia";

// Sets data-dyslexia on <html>; global.css restyles article text under it.
export function DyslexiaToggle() {
	const [on, setOn] = useState(false);

	useEffect(() => {
		setOn(document.documentElement.dataset.dyslexia === "on");
	}, []);

	function toggle() {
		const next = !on;
		const root = document.documentElement;
		if (next) root.dataset.dyslexia = "on";
		else delete root.dataset.dyslexia;
		try {
			if (next) localStorage.setItem(storageKey, "on");
			else localStorage.removeItem(storageKey);
		} catch {
			// Storage blocked (private mode etc.): the choice lasts this page only.
		}
		setOn(next);
	}

	return (
		<button
			type="button"
			onClick={toggle}
			className="link-button"
			aria-pressed={on}
		>
			dyslexia mode: {on ? "on" : "off"}
		</button>
	);
}
