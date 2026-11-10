"use client";

import { useEffect, useState } from "react";

// Each setting maps to a data-read-* attribute on <html>; global.css
// restyles .reading-page under it. The first option is the default and
// means "attribute absent".
const settings = {
	font: { label: "font", options: ["default", "dyslexic", "plain"] },
	size: { label: "size", options: ["default", "large", "larger"] },
	spacing: { label: "spacing", options: ["default", "wide"] },
} as const;

type Key = keyof typeof settings;
type Prefs = { [K in Key]: (typeof settings)[K]["options"][number] };

const keys = Object.keys(settings) as Key[];
const defaults: Prefs = {
	font: "default",
	size: "default",
	spacing: "default",
};

// Must match the key and attribute names in the inline script in app/layout.tsx.
const storageKey = "reading";
const attr = (key: Key) =>
	`read${key[0].toUpperCase()}${key.slice(1)}` as const;

function apply(prefs: Prefs) {
	const data = document.documentElement.dataset;
	for (const key of keys) {
		if (prefs[key] === "default") delete data[attr(key)];
		else data[attr(key)] = prefs[key];
	}
}

export function ReadingSettings() {
	const [prefs, setPrefs] = useState<Prefs>(defaults);

	useEffect(() => {
		const data = document.documentElement.dataset;
		const current = { ...defaults };
		for (const key of keys) {
			const value = data[attr(key)];
			if ((settings[key].options as readonly string[]).includes(value ?? "")) {
				(current as Record<Key, string>)[key] = value as string;
			}
		}
		setPrefs(current);
	}, []);

	function update(next: Prefs) {
		apply(next);
		try {
			const changed = keys.some((key) => next[key] !== "default");
			if (changed) localStorage.setItem(storageKey, JSON.stringify(next));
			else localStorage.removeItem(storageKey);
		} catch {
			// Storage blocked (private mode etc.): the choice lasts this page only.
		}
		setPrefs(next);
	}

	const isDefault = keys.every((key) => prefs[key] === "default");

	return (
		<details className="reading-settings">
			<summary className="link-button">reading settings</summary>
			<div className="reading-settings__panel">
				{keys.map((key) => (
					// biome-ignore lint/a11y/useSemanticElements: a fieldset would bring default borders and legend layout
					<div
						key={key}
						role="group"
						aria-labelledby={`reading-${key}`}
						className="reading-settings__row"
					>
						<span id={`reading-${key}`} className="reading-settings__label">
							{settings[key].label}:
						</span>
						{settings[key].options.map((option, i) => (
							<span key={option}>
								{i > 0 && <span aria-hidden="true"> │ </span>}
								<button
									type="button"
									className="link-button"
									aria-pressed={prefs[key] === option}
									onClick={() => update({ ...prefs, [key]: option })}
								>
									{option}
								</button>
							</span>
						))}
					</div>
				))}
				{!isDefault && (
					<button
						type="button"
						className="link-button"
						onClick={() => update(defaults)}
					>
						reset
					</button>
				)}
			</div>
		</details>
	);
}
