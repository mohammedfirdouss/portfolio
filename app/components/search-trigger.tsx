"use client";

import {
	useEffect,
	useId,
	useRef,
	useState,
	type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { useRouter } from "next/navigation";

type SearchItem = {
	title: string;
	description: string;
	href: string;
	type: string;
	tags?: string[];
	external?: boolean;
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const FOCUSABLE =
	'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function SearchTrigger() {
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState("");
	const [items, setItems] = useState<SearchItem[] | null>(null);
	const [activeIndex, setActiveIndex] = useState(0);
	const inputRef = useRef<HTMLInputElement>(null);
	const dialogRef = useRef<HTMLDivElement>(null);
	const router = useRouter();
	const baseId = useId();
	const listboxId = `${baseId}-listbox`;
	const optionId = (index: number) => `${baseId}-option-${index}`;

	function close() {
		setOpen(false);
		setQuery("");
		setActiveIndex(0);
	}

	useEffect(() => {
		function onKeyDown(e: KeyboardEvent) {
			const target = e.target as HTMLElement;
			const isTyping =
				target.tagName === "INPUT" ||
				target.tagName === "TEXTAREA" ||
				target.isContentEditable;

			if (e.key === "Escape") {
				setOpen(false);
				setQuery("");
				setActiveIndex(0);
				return;
			}
			if (
				(e.key === "/" && !isTyping) ||
				((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")
			) {
				e.preventDefault();
				setOpen(true);
				inputRef.current?.focus();
			}
		}
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, []);

	useEffect(() => {
		if (open && items === null) {
			fetch(`${basePath}/search-index.json`)
				.then((res) => res.json())
				.then(setItems)
				.catch(() => setItems([]));
		}
	}, [open, items]);

	// Focus the input on open, lock body scroll, and restore focus/scroll on close.
	useEffect(() => {
		if (!open) return;
		const previouslyFocused = document.activeElement as HTMLElement | null;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		// The input is mounted by the time this effect runs.
		inputRef.current?.focus();
		return () => {
			document.body.style.overflow = previousOverflow;
			if (previouslyFocused && document.contains(previouslyFocused)) {
				previouslyFocused.focus();
			}
		};
	}, [open]);

	const results = (() => {
		if (!items) return [];
		const q = query.trim().toLowerCase();
		if (!q) return items.slice(0, 8);
		return items
			.filter((item) =>
				[item.title, item.description, item.type, ...(item.tags ?? [])]
					.join(" ")
					.toLowerCase()
					.includes(q),
			)
			.slice(0, 20);
	})();

	const active =
		results.length === 0 ? -1 : Math.min(activeIndex, results.length - 1);

	useEffect(() => {
		if (!open || active < 0) return;
		document
			.getElementById(`${baseId}-option-${active}`)
			?.scrollIntoView({ block: "nearest" });
	}, [open, active, baseId]);

	function go(item: SearchItem) {
		close();
		if (item.external) {
			window.open(item.href, "_blank", "noopener,noreferrer");
		} else {
			router.push(item.href);
		}
	}

	function onInputKeyDown(e: ReactKeyboardEvent<HTMLInputElement>) {
		if (e.nativeEvent.isComposing) return;
		const count = results.length;
		switch (e.key) {
			case "ArrowDown":
				if (!count) return;
				e.preventDefault();
				setActiveIndex((active + 1) % count);
				break;
			case "ArrowUp":
				if (!count) return;
				e.preventDefault();
				setActiveIndex((active - 1 + count) % count);
				break;
			case "Home":
				if (!count || e.shiftKey) return;
				e.preventDefault();
				setActiveIndex(0);
				break;
			case "End":
				if (!count || e.shiftKey) return;
				e.preventDefault();
				setActiveIndex(count - 1);
				break;
			case "Enter":
				if (active < 0) return;
				e.preventDefault();
				go(results[active]);
				break;
		}
	}

	function onDialogKeyDown(e: ReactKeyboardEvent<HTMLDivElement>) {
		if (e.key !== "Tab" || !dialogRef.current) return;
		const focusable = Array.from(
			dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
		);
		if (focusable.length === 0) {
			e.preventDefault();
			return;
		}
		const first = focusable[0];
		const last = focusable[focusable.length - 1];
		const current = document.activeElement;
		if (
			e.shiftKey &&
			(current === first || !dialogRef.current.contains(current))
		) {
			e.preventDefault();
			last.focus();
		} else if (
			!e.shiftKey &&
			(current === last || !dialogRef.current.contains(current))
		) {
			e.preventDefault();
			first.focus();
		}
	}

	return (
		<>
			<button
				type="button"
				onClick={() => setOpen(true)}
				className="link-button"
				aria-haspopup="dialog"
			>
				search
			</button>
			{open && (
				<div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4">
					<button
						type="button"
						aria-label="Close search"
						tabIndex={-1}
						className="absolute inset-0 bg-black/30 cursor-default"
						onClick={close}
					/>
					<div
						ref={dialogRef}
						role="dialog"
						aria-modal="true"
						aria-label="Search"
						onKeyDown={onDialogKeyDown}
						className="relative w-full max-w-lg bg-[color:var(--bg)] rounded shadow-xl border border-[color:var(--rule)] overflow-hidden"
					>
						<div className="flex items-center gap-2 px-4 py-3 border-b border-[color:var(--rule)] text-sm text-[color:var(--muted)]">
							<span aria-hidden="true">grep</span>
							<input
								ref={inputRef}
								value={query}
								onChange={(e) => {
									setQuery(e.target.value);
									setActiveIndex(0);
								}}
								onKeyDown={onInputKeyDown}
								placeholder="search posts, projects, talks..."
								aria-label="Search posts, projects, and talks"
								role="combobox"
								aria-autocomplete="list"
								aria-expanded={results.length > 0}
								aria-controls={listboxId}
								aria-activedescendant={
									active >= 0 ? optionId(active) : undefined
								}
								autoComplete="off"
								spellCheck={false}
								className="flex-1 outline-none bg-transparent text-[color:var(--fg)] text-base"
							/>
							<kbd className="text-xs border border-[color:var(--rule)] rounded px-1.5 py-0.5">
								esc
							</kbd>
						</div>
						<div className="max-h-96 overflow-y-auto">
							{items === null ? (
								<div
									className="px-4 py-6 text-sm text-[color:var(--muted)]"
									role="status"
								>
									Loading…
								</div>
							) : results.length === 0 ? (
								<div
									className="px-4 py-6 text-sm text-[color:var(--muted)]"
									role="status"
								>
									No matches.
								</div>
							) : null}
							<div id={listboxId} role="listbox" aria-label="Search results">
								{results.map((item, index) => (
									// biome-ignore lint/a11y/useKeyWithClickEvents: arrow keys and Enter are handled on the search input (combobox pattern)
									// biome-ignore lint/a11y/useFocusableInteractive: options are reached with aria-activedescendant, focus stays on the input
									<div
										key={`${item.type}-${item.href}`}
										id={optionId(index)}
										role="option"
										aria-selected={index === active}
										onClick={() => go(item)}
										onMouseMove={() => {
											if (index !== active) setActiveIndex(index);
										}}
										className={`w-full text-left px-4 py-3 cursor-pointer hover:bg-[color:var(--code-bg)] border-b border-[color:var(--rule)] last:border-0${
											index === active ? " bg-[color:var(--code-bg)]" : ""
										}`}
									>
										<div className="flex items-center gap-2">
											<span className="text-xs uppercase tracking-wide text-[color:var(--muted)]">
												{item.type}
											</span>
											<span className="text-[color:var(--link)] font-bold">
												{item.title}
											</span>
											{item.external && (
												<span className="text-[color:var(--muted)] text-xs">
													↗
													<span className="sr-only"> (opens in a new tab)</span>
												</span>
											)}
										</div>
										{item.description && (
											<div className="text-sm text-[color:var(--muted)] mt-0.5 line-clamp-1">
												{item.description}
											</div>
										)}
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			)}
		</>
	);
}
