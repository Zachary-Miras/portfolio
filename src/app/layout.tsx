import type { Metadata } from "next";
import { Google_Sans_Flex } from "next/font/google";
import "./globals.css";

import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const googleSans = Google_Sans_Flex({
	subsets: ["latin"],
	variable: "--font-sans",
	display: "swap",
});

export const metadata: Metadata = {
	title: "Zachary Miras — Développeur fullstack · Marseille",
	description:
		"Zachary Miras, étudiant en Master Ingénierie du Développement Logiciel à Aix-Marseille Université, en alternance. Projets web fullstack (Next.js, TypeScript) et .NET.",
	keywords: [
		"Zachary Miras",
		"développeur fullstack",
		"fullstack developer",
		"Next.js",
		"TypeScript",
		".NET",
		"Marseille",
		"portfolio",
	],
	authors: [{ name: "Zachary Miras" }],
	openGraph: {
		title: "Zachary Miras — Développeur fullstack",
		description:
			"Master Ingénierie du Développement Logiciel à Aix-Marseille Université, en alternance. Projets web fullstack et .NET.",
		type: "website",
		locale: "fr_FR",
	},
};

// Applique le thème enregistré avant l'affichage pour éviter un flash
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t="dark";document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="dark";}})();`;

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='fr' data-theme='dark' suppressHydrationWarning>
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
