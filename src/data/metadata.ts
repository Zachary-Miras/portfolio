import type { Lang } from "@/context/LanguageContext";
import type { Metadata } from "next";

export const titles: Record<Lang, string> = {
	fr: "Zachary Miras — Développeur fullstack · Marseille",
	en: "Zachary Miras — Fullstack developer · Marseille",
};

const description: Record<Lang, string> = {
	fr: "Zachary Miras, étudiant en Master Ingénierie du Développement Logiciel à Aix-Marseille Université, en alternance. Projets web fullstack (Next.js, TypeScript) et .NET.",
	en: "Zachary Miras, Master’s student in Software Development Engineering at Aix-Marseille University, on a work-study contract. Fullstack web (Next.js, TypeScript) and .NET projects.",
};

// Aperçu affiché quand le lien est partagé
const share: Record<Lang, { title: string; description: string; locale: string }> = {
	fr: {
		title: "Zachary Miras — Développeur fullstack",
		description:
			"Master Ingénierie du Développement Logiciel à Aix-Marseille Université, en alternance. Projets web fullstack et .NET.",
		locale: "fr_FR",
	},
	en: {
		title: "Zachary Miras — Fullstack developer",
		description:
			"Master’s in Software Development Engineering at Aix-Marseille University, on a work-study contract. Fullstack web and .NET projects.",
		locale: "en_US",
	},
};

export const paths: Record<Lang, string> = { fr: "/", en: "/en" };

export function siteMetadata(lang: Lang): Metadata {
	return {
		metadataBase: new URL("https://www.zachary-miras.dev"),
		title: titles[lang],
		description: description[lang],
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
		alternates: {
			canonical: paths[lang],
			languages: { ...paths, "x-default": paths.fr },
		},
		openGraph: { ...share[lang], type: "website", url: paths[lang] },
	};
}
