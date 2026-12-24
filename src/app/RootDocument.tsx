import type { Lang } from "@/context/LanguageContext";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Google_Sans_Flex } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const googleSans = Google_Sans_Flex({
	subsets: ["latin"],
	variable: "--font-sans",
	display: "swap",
});

// Applique le thème enregistré avant l'affichage pour éviter un flash
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t="dark";document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="dark";}})();`;

// Page HTML commune aux versions française (/) et anglaise (/en)
export default function RootDocument({ lang, children }: { lang: Lang; children: ReactNode }) {
	return (
		<html lang={lang} data-theme='dark' suppressHydrationWarning>
			<head>
				<script dangerouslySetInnerHTML={{ __html: themeScript }} />
			</head>
			<body className={googleSans.variable} suppressHydrationWarning>
				{children}
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	);
}
