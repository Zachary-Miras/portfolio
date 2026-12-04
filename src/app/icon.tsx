import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
	return new ImageResponse(
		(
			<svg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'>
				<rect width='32' height='32' rx='8' fill='#1a73e8' />
				<path d='M7 9h14v3.6L12.6 21H21v3.6H7v-3.6L15.4 12.6H7z' fill='#ffffff' />
				<circle cx='25.4' cy='22.8' r='2.8' fill='#ffffff' />
			</svg>
		),
		{ width: 32, height: 32 },
	);
}
