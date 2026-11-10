import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { siteUrl } from "./site";

export const ogSize = { width: 1200, height: 630 };

const profileImg = readFileSync(join(process.cwd(), "assets/profile.png"));
const profileSrc = `data:image/png;base64,${profileImg.toString("base64")}`;

/**
 * Renders a per-page Open Graph image in the same visual style as the root
 * `app/opengraph-image.tsx`: off-white background, black title, blue
 * accent chip, and the profile photo on the right.
 */
export function renderPageOgImage({
	title,
	kicker,
	subtitle,
}: {
	/** The page title (blog post or project title). */
	title: string;
	/** Small label above the title, e.g. "Blog" or "Project". */
	kicker: string;
	/** Optional line under the title, e.g. a talk's event. */
	subtitle?: string;
}) {
	// Long titles need a smaller font to stay inside the frame.
	const titleSize = title.length > 70 ? 44 : title.length > 40 ? 52 : 60;

	return new ImageResponse(
		<div
			style={{
				background: "#eae6cd",
				width: "100%",
				height: "100%",
				display: "flex",
				alignItems: "center",
				padding: "80px",
				fontFamily: "system-ui, sans-serif",
				gap: "64px",
			}}
		>
			{/* Left: text */}
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					flex: 1,
				}}
			>
				<div
					style={{
						display: "flex",
						flexDirection: "column",
					}}
				>
					<div
						style={{
							display: "flex",
							marginBottom: "24px",
						}}
					>
						<div
							style={{
								background: "transparent",
								border: "1px solid #8a4f00",
								color: "#8a4f00",
								fontSize: "18px",
								padding: "6px 16px",
								borderRadius: "6px",
								fontWeight: 500,
							}}
						>
							{kicker}
						</div>
					</div>

					<div
						style={{
							fontSize: `${titleSize}px`,
							fontWeight: 900,
							color: "#1f2933",
							letterSpacing: "-2px",
							lineHeight: 1.1,
							marginBottom: "24px",
						}}
					>
						{title}
					</div>

					{subtitle && (
						<div
							style={{
								fontSize: "26px",
								color: "#8a4f00",
								fontWeight: 500,
								letterSpacing: "-0.3px",
								marginBottom: "8px",
							}}
						>
							{subtitle}
						</div>
					)}

					<div
						style={{
							fontSize: "26px",
							color: "#4b5563",
							fontWeight: 400,
							letterSpacing: "-0.3px",
						}}
					>
						Mohammed Firdous
					</div>

					<div
						style={{
							marginTop: "40px",
							fontSize: "18px",
							color: "#6b7280",
						}}
					>
						{siteUrl.replace(/^https?:\/\//, "")}
					</div>
				</div>
			</div>

			{/* Right: profile photo */}
			<img
				src={profileSrc}
				alt="Mohammed Firdous"
				style={{
					width: "280px",
					height: "280px",
					borderRadius: "50%",
					objectFit: "cover",
					border: "4px solid #e5e7eb",
					flexShrink: 0,
				}}
			/>
		</div>,
		{ ...ogSize },
	);
}
