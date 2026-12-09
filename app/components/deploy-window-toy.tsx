"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// A browser-only model of the Deploy Window Operator. No cluster behind it:
// the rules below mirror what the real controller does to a Deployment.
//   - Window closed and not suspended: spec.paused is true, so a new image waits.
//   - Window open, or suspend is true: the rollout runs, one pod at a time.
//   - A rollout caught by a closing window stops where it is.
const REPLICAS = 3;
const STEP_MS = 700;

export function DeployWindowToy({ compact = false }: { compact?: boolean }) {
	const [open, setOpen] = useState(false);
	const [suspend, setSuspend] = useState(false);
	const [desired, setDesired] = useState(1);
	// `sets` counts one ReplicaSet per image that has ever had a pod. An image
	// pushed and replaced while the window was closed never gets one.
	const [{ pods, sets }, setRollout] = useState({
		pods: Array<number>(REPLICAS).fill(1),
		sets: 1,
	});

	const paused = !open && !suspend;
	const pending = pods.some((version) => version !== desired);
	const rolling = pending && !paused;

	// The ticker reads the newest image from a ref, so pushing again mid-rollout
	// retargets the next pod without restarting the timer.
	const target = useRef(desired);
	useEffect(() => {
		target.current = desired;
	}, [desired]);

	useEffect(() => {
		if (!rolling) return;
		const timer = setInterval(() => {
			setRollout((current) => {
				const next = current.pods.findIndex((v) => v !== target.current);
				if (next === -1) return current;
				return {
					pods: current.pods.map((v, i) => (i === next ? target.current : v)),
					sets: current.pods.includes(target.current)
						? current.sets
						: current.sets + 1,
				};
			});
		}, STEP_MS);
		return () => clearInterval(timer);
	}, [rolling]);

	const image = `web:v${desired}`;
	const mixed = new Set(pods).size > 1;
	let nudge: string;
	if (paused && mixed) {
		nudge = "Stopped part way. The rollout finishes when the window opens.";
	} else if (paused && pending) {
		nudge = `Held. ${image} is waiting and nothing rolled out. Now open the window.`;
	} else if (rolling) {
		nudge = `Rolling out ${image}, one pod at a time.`;
	} else if (suspend) {
		nudge = "Suspend is on, so deploys go through at any hour. Untick it.";
	} else if (paused) {
		nudge =
			desired > 1
				? "The window is closed. Push another image."
				: "The window is closed. Push a new image and see what happens.";
	} else {
		nudge =
			desired > 1
				? "Rolled out. Close the window, then try to deploy."
				: "The window is open, so deploys go through. Push a new image.";
	}

	return (
		<section className="toy" aria-label="Deploy window demo">
			<p className="toy__title">Try it: deploy outside business hours</p>
			<p className="toy__clock">
				<span className={open ? "toy__chip toy__chip--open" : "toy__chip"}>
					{open ? "window open" : "window closed"}
				</span>
				{open ? "Mon 10:00" : "Fri 18:30"} · allowed Mon to Fri, 09:00 to 17:00
			</p>

			<div className="toy__deployment">
				<dl className="toy__spec">
					<div>
						<dt>image</dt>
						<dd>{image}</dd>
					</div>
					<div>
						<dt>spec.paused</dt>
						<dd>{String(paused)}</dd>
					</div>
					<div>
						<dt>ReplicaSets</dt>
						<dd>{sets}</dd>
					</div>
				</dl>
				<ul className="toy__pods" aria-label="Running pods">
					{pods.map((version, i) => (
						<li
							key={i}
							className={
								version === desired ? "toy__pod" : "toy__pod toy__pod--old"
							}
						>
							v{version}
						</li>
					))}
				</ul>
			</div>

			<p className="toy__nudge" aria-live="polite">
				{nudge}
			</p>

			<div className="toy__controls">
				<button
					type="button"
					className="toy__button"
					onClick={() => setDesired((version) => version + 1)}
				>
					Push a new image
				</button>
				<button
					type="button"
					className="toy__button"
					onClick={() => setOpen((value) => !value)}
				>
					{open ? "Close the window" : "Open the window"}
				</button>
				{!compact && (
					<label className="toy__check">
						<input
							type="checkbox"
							checked={suspend}
							onChange={(event) => setSuspend(event.target.checked)}
						/>
						suspend: true, for an emergency fix
					</label>
				)}
			</div>

			<p className="toy__foot">
				A simulation of my Deploy Window Operator.
				{compact && (
					<>
						{" "}
						<Link href="/projects/DeployWindowOperator" className="prose-link">
							How it works →
						</Link>
					</>
				)}
			</p>
		</section>
	);
}
