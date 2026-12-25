"use client";

import { paths, titles } from "@/data/metadata";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

export type Lang = "fr" | "en";

const translations = {
	nav: {
		about: { fr: "À propos", en: "About" },
		projects: { fr: "Projets", en: "Projects" },
		contact: { fr: "Contact", en: "Contact" },
		theme: { fr: "Changer de thème (clair / sombre)", en: "Toggle light / dark theme" },
		lang: { fr: "Afficher le site en anglais", en: "Afficher le site en français" },
	},
	hero: {
		hello: { fr: "Salut, moi c’est Zachary.", en: "Hi, I’m Zachary." },
		status: {
			fr: "En alternance · disponible en CDI dès septembre 2027",
			en: "Work-study · available for a full-time role from September 2027",
		},
		// Version mobile, pour tenir sur une ligne
		statusShort: {
			fr: "En alternance · CDI dès septembre 2027",
			en: "Work-study · full-time from Sep 2027",
		},
		titleStart: { fr: "Je construis des applications ", en: "I build applications " },
		titleAccent: { fr: "qui tiennent debout", en: "that hold up" },
		titleEnd: {
			fr: ", du web fullstack au .NET industriel.",
			en: ", from fullstack web to industrial .NET.",
		},
		lede: {
			fr: "Je suis en **Master 2 Ingénierie du Développement Logiciel** à **Aix-Marseille Université**, en **alternance** à la **Direction du numérique de l’université**, où je développe son **API Gateway**. Chez **Capgemini Engineering**, j’ai préparé l’infrastructure d’un **MES** industriel et **développé une application WPF/.NET 8**. À côté, je construis des produits qui [[tournent vraiment]] : réservation avec paiement Stripe, kanban temps réel, site immobilier avec carte interactive.",
			en: "I’m a second-year **Master’s student in Software Development Engineering** at **Aix-Marseille University**, on a **work-study** contract with the **university’s Digital Services department**, where I’m developing its **API gateway**. At **Capgemini Engineering**, I prepared the infrastructure of an industrial **MES** and **built a WPF/.NET 8 application**. On the side, I build products that [[actually run]]: Stripe-powered booking, a real-time kanban, a real estate site with an interactive map.",
		},
		ctaProjects: { fr: "Voir mes projets", en: "View my projects" },
		ctaContact: { fr: "M’écrire", en: "Write to me" },
		ctaCv: { fr: "Mon CV", en: "My CV (in French)" },
	},
	facts: [
		{
			label: { fr: "Formation", en: "Education" },
			value: { fr: "Master 2 IDL", en: "Master’s in Software Eng." },
			sub: { fr: "Aix-Marseille Université · 2025 – 2027", en: "Aix-Marseille University · 2025 – 2027" },
		},
		{
			label: { fr: "Alternance", en: "Work-study" },
			value: { fr: "API Gateway", en: "API gateway" },
			sub: { fr: "Direction du numérique AMU · depuis nov. 2026", en: "AMU Digital Services · since Nov 2026" },
		},
		{
			label: { fr: "Dernier stage", en: "Latest internship" },
			value: { fr: "Capgemini Engineering", en: "Capgemini Engineering" },
			sub: { fr: "Informatique industrielle · 2026", en: "Industrial IT · 2026" },
		},
		{
			label: { fr: "En ligne", en: "Live" },
			value: { fr: "3 projets déployés", en: "3 deployed projects" },
			sub: { fr: "Spa, FlowBoard, Real Estate", en: "Spa, FlowBoard, Real Estate" },
		},
	],
	about: {
		pathTitle: { fr: "Parcours", en: "Background" },
		stackTitle: { fr: "Stack technique", en: "Tech stack" },
	},
	timeline: [
		{
			date: { fr: "2025 – 2027", en: "2025 – 2027" },
			title: {
				fr: "Master Ingénierie du Développement Logiciel — Aix-Marseille Université",
				en: "Master’s in Software Development Engineering — Aix-Marseille University",
			},
			children: [
				{
					date: { fr: "M2 · Alternance · nov. 2026 – sept. 2027", en: "Year 2 · Work-study · Nov 2026 – Sep 2027" },
					title: {
						fr: "Direction du numérique — Aix-Marseille Université",
						en: "Digital Services — Aix-Marseille University",
					},
					bullets: {
						fr: [
							"Reprise et développement de l’**API Gateway** de l’université (**Apache APISIX**)",
							"Remise en service sous **Docker Swarm**",
							"À venir : migration vers **Kubernetes** et interface d’administration",
						],
						en: [
							"Took over and am developing the university’s **API gateway** (**Apache APISIX**)",
							"Brought it back up on **Docker Swarm**",
							"Next: migration to **Kubernetes** and an admin interface",
						],
					},
				},
				{
					date: { fr: "M1 · Stage · mai – août 2026", en: "Year 1 · Internship · May – Aug 2026" },
					title: {
						fr: "Capgemini Engineering — informatique industrielle",
						en: "Capgemini Engineering — industrial IT",
					},
					bullets: {
						fr: [
							"Infrastructure d’**ABB Ability MOM** (Windows Server, SQL Server, OPC UA)",
							"Développement de **DemoLauncher**, application **WPF/.NET 8** qui orchestre des démos multi-écrans",
							"VM, sessions RDP en mode kiosque, pilotage par API REST",
						],
						en: [
							"Infrastructure for **ABB Ability MOM** (Windows Server, SQL Server, OPC UA)",
							"Built **DemoLauncher**, a **WPF/.NET 8** app orchestrating multi-screen demos",
							"VMs, kiosk-mode RDP sessions, REST API control",
						],
					},
				},
			],
		},
		{
			date: { fr: "2022 – 2025", en: "2022 – 2025" },
			title: {
				fr: "Licence Informatique — Aix-Marseille Université",
				en: "Bachelor’s in Computer Science — Aix-Marseille University",
			},
			children: [
				{
					date: { fr: "Stage · 2025", en: "Internship · 2025" },
					title: {
						fr: "APTITUDES Méditerranée SI&I — développement",
						en: "APTITUDES Méditerranée SI&I — development",
					},
					bullets: {
						fr: ["**API C#** et automatisation d’un **ERP** avec **n8n**", "Gestion des flux, SQL, tests Postman"],
						en: ["**C# API** and **ERP** automation with **n8n**", "Data flows, SQL, Postman testing"],
					},
				},
			],
		},
	],
	stack: [
		{ label: { fr: "Frontend", en: "Frontend" }, items: ["React", "Next.js", "Angular", "TypeScript", "Tailwind CSS"] },
		{ label: { fr: "Backend", en: "Backend" }, items: ["Node.js", "C# / .NET", "Spring", "Python", "Prisma", "REST API"] },
		{ label: { fr: "Données", en: "Databases" }, items: ["PostgreSQL", "MongoDB", "SQL Server"] },
		{ label: { fr: "Infra", en: "Infra" }, items: ["Docker", "Linux", "Windows Server", "Git"] },
	],
	projects: {
		title: { fr: "Ce que j’ai construit", en: "What I’ve built" },
		demo: { fr: "Démo", en: "Demo" },
		code: { fr: "Code", en: "Code" },
		notDeployed: { fr: "Non déployé", en: "Not deployed" },
		next: { fr: "capture suivante", en: "next screenshot" },
		screenshot: { fr: "Capture", en: "Screenshot" },
	},
	contact: {
		title: { fr: "Un projet, une question ?", en: "A project, a question?" },
		subtitle: {
			fr: "Le plus simple reste l’email. Sinon, le formulaire fait très bien l’affaire.",
			en: "Email is the simplest way. Otherwise, the form works just as well.",
		},
		name: { fr: "Nom", en: "Name" },
		email: { fr: "Email", en: "Email" },
		message: { fr: "Message", en: "Message" },
		phName: { fr: "Votre nom", en: "Your name" },
		phEmail: { fr: "votre@email.com", en: "your@email.com" },
		phMessage: { fr: "Votre message…", en: "Your message…" },
		send: { fr: "Envoyer", en: "Send" },
		sending: { fr: "Envoi…", en: "Sending…" },
		success: { fr: "Message envoyé, merci !", en: "Message sent, thanks!" },
		error: { fr: "L’envoi n’a pas abouti.", en: "Sending failed." },
		errorLink: { fr: "M’écrire directement par email", en: "Email me directly" },
	},
	footer: {
		rights: { fr: "Tous droits réservés.", en: "All rights reserved." },
		top: { fr: "Haut de page", en: "Back to top" },
	},
} as const;

type Translations = typeof translations;

interface LanguageContextType {
	lang: Lang;
	toggleLang: () => void;
	t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ initialLang, children }: { initialLang: Lang; children: ReactNode }) {
	const [lang, setLang] = useState<Lang>(initialLang);

	useEffect(() => {
		document.documentElement.lang = lang;
		document.title = titles[lang];
	}, [lang]);

	// Boutons Précédent et Suivant du navigateur : la langue suit l'adresse
	useEffect(() => {
		const onPopState = () => setLang(window.location.pathname.startsWith(paths.en) ? "en" : "fr");
		window.addEventListener("popstate", onPopState);
		return () => window.removeEventListener("popstate", onPopState);
	}, []);

	// La langue est dans l'adresse (/ ou /en) : elle est gardée au rechargement et dans un lien partagé
	const toggleLang = () => {
		const next: Lang = lang === "fr" ? "en" : "fr";
		setLang(next);
		window.history.replaceState(null, "", paths[next] + window.location.search + window.location.hash);
	};

	return (
		<LanguageContext.Provider value={{ lang, toggleLang, t: translations }}>
			{children}
		</LanguageContext.Provider>
	);
}

export function useTranslation() {
	const context = useContext(LanguageContext);
	if (!context) throw new Error("useTranslation must be used within LanguageProvider");
	return context;
}
