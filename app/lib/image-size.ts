import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";

/**
 * Pixel size of an image in public/, read at build time. Put it on the <img>
 * so the browser reserves the space before a lazy image loads; otherwise the
 * page shifts and "contents" links land in the wrong place. Returns nothing
 * for images hosted elsewhere or that can't be measured, so an odd file never
 * stops the build.
 */
export function publicImageSize(src?: string): {
	width?: number;
	height?: number;
} {
	if (!src?.startsWith("/") || src.startsWith("//")) return {};
	try {
		const file = decodeURI(src.split(/[?#]/)[0]);
		const { width, height, orientation } = imageSize(
			fs.readFileSync(path.join(process.cwd(), "public", file)),
		);
		// EXIF orientations 5 to 8 are shown rotated by a quarter turn.
		return orientation && orientation >= 5
			? { width: height, height: width }
			: { width, height };
	} catch {
		return {};
	}
}
