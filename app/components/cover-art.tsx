// Generated "field survey" cover art: contour rings around a few seeded
// peaks, a survey marker and edge ticks. Same seed, same picture, so each
// project keeps its own map. Rendered at build time; no client JS.

const accents = ["#b8791f", "#a4492c", "#5f6b2e", "#2f5d62", "#6b3a5b"];

function hash(text: string) {
	let h = 2166136261;
	for (let i = 0; i < text.length; i++) {
		h ^= text.charCodeAt(i);
		h = Math.imul(h, 16777619);
	}
	return h >>> 0;
}

// mulberry32: small, fast, deterministic.
function random(seed: string) {
	let a = hash(seed);
	return () => {
		a = (a + 0x6d2b79f5) | 0;
		let t = Math.imul(a ^ (a >>> 15), 1 | a);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

export function accentFor(seed: string) {
	return accents[hash(seed) % accents.length];
}

const W = 400;
const H = 260;
const POINTS = 40;

function ring(
	cx: number,
	cy: number,
	r: number,
	harmonics: { k: number; amp: number; phase: number }[],
) {
	const pts: string[] = [];
	for (let i = 0; i < POINTS; i++) {
		const t = (i / POINTS) * Math.PI * 2;
		const wobble = harmonics.reduce(
			(sum, h) => sum + h.amp * Math.sin(h.k * t + h.phase),
			1,
		);
		const x = cx + Math.cos(t) * r * wobble;
		const y = cy + Math.sin(t) * r * wobble * 0.8;
		pts.push(`${Math.round(x)} ${Math.round(y)}`);
	}
	return `M${pts.join("L")}Z`;
}

export function CoverArt({
	seed,
	label,
	className,
}: {
	seed: string;
	/** Small survey-style caption in the corner, e.g. the project year. */
	label?: string;
	className?: string;
}) {
	const rand = random(seed);
	const peaks = 2 + Math.floor(rand() * 2);
	const paths: string[] = [];
	let main = { x: W / 2, y: H / 2 };

	for (let p = 0; p < peaks; p++) {
		const cx = 40 + rand() * (W - 80);
		const cy = 30 + rand() * (H - 60);
		if (p === 0) main = { x: cx, y: cy };
		const harmonics = [2, 3, 5].map((k) => ({
			k,
			amp: (0.05 + rand() * 0.1) / (k / 2),
			phase: rand() * Math.PI * 2,
		}));
		const rings = 5 + Math.floor(rand() * 5);
		const step = 9 + rand() * 9;
		for (let i = 1; i <= rings; i++) {
			paths.push(ring(cx, cy, i * step, harmonics));
		}
	}

	const ticks: string[] = [];
	for (let x = 20; x < W; x += 20) {
		const len = x % 100 === 0 ? 8 : 4;
		ticks.push(`M${x} 0V${len}M${x} ${H}V${H - len}`);
	}
	for (let y = 20; y < H; y += 20) {
		const len = y % 100 === 0 ? 8 : 4;
		ticks.push(`M0 ${y}H${len}M${W} ${y}H${W - len}`);
	}

	const mx = Math.round(main.x);
	const my = Math.round(main.y);

	return (
		<svg
			viewBox={`0 0 ${W} ${H}`}
			preserveAspectRatio="xMidYMid slice"
			className={`cover-art ${className ?? ""}`}
			style={{ "--card-accent": accentFor(seed) } as React.CSSProperties}
			aria-hidden="true"
			focusable="false"
		>
			<rect width={W} height={H} className="cover-art__bg" />
			<path d={paths.join("")} className="cover-art__lines" />
			<path d={ticks.join("")} className="cover-art__ticks" />
			<path
				d={`M${mx - 7} ${my}H${mx + 7}M${mx} ${my - 7}V${my + 7}`}
				className="cover-art__marker"
			/>
			<circle cx={mx} cy={my} r="11" className="cover-art__marker" />
			{label && (
				<text
					x={W - 14}
					y={H - 14}
					textAnchor="end"
					className="cover-art__label"
				>
					{label}
				</text>
			)}
		</svg>
	);
}
