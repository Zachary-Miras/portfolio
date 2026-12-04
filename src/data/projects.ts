type Localized = { fr: string; en: string };

export type Project = {
	title: string;
	badge?: Localized;
	subtitle: Localized;
	description: Localized;
	highlights: { fr: string[]; en: string[] };
	tech: string[];
	screenshots: string[];
	liveUrl: string | null;
	githubUrl: string | null;
};

export const projects: Project[] = [
	{
		title: "Spa Booking App",
		badge: undefined,
		subtitle: {
			fr: "Plateforme de Réservation Fullstack",
			en: "Fullstack Reservation Platform",
		},
		description: {
			fr: "Application web de réservation permettant de sélectionner un soin, choisir un créneau via **Calendly** et effectuer un **paiement sécurisé avec Stripe**. **Backoffice administrateur** inclus.",
			en: "Web booking app to select a treatment, choose a slot via **Calendly**, and make **secure payments with Stripe**. Includes an **admin backoffice**.",
		},
		highlights: {
			fr: [
				"Flow complet : service → créneau → paiement → confirmation",
				"Webhooks Stripe idempotents",
				"Synchronisation Calendly (création + annulation + retry)",
				"State machine pour gestion des statuts",
			],
			en: [
				"Full flow: service → slot → payment → confirmation",
				"Idempotent Stripe webhooks",
				"Calendly sync (creation + cancellation + retry)",
				"State machine for status management",
			],
		},
		tech: [
			"Next.js",
			"React",
			"TypeScript",
			"Tailwind CSS",
			"MongoDB",
			"Stripe",
			"Calendly API",
			"Zod",
			"Vitest",
			"REST API",
		],
		screenshots: [
			"/demos/Spa/spa-1.webp",
			"/demos/Spa/spa-2.webp",
			"/demos/Spa/spa-3.webp",
			"/demos/Spa/spa-4.webp",
			"/demos/Spa/spa-5.webp",
			"/demos/Spa/spa-6.webp",
			"/demos/Spa/spa-7.webp",
			"/demos/Spa/spa-8.webp",
		],
		liveUrl: "https://spa.zachary-miras.dev/",
		githubUrl: "https://github.com/Zachary-Miras/Spa",
	},
	{
		title: "FlowBoard",
		badge: undefined,
		subtitle: {
			fr: "Kanban Collaboratif Temps Réel",
			en: "Real-Time Collaborative Kanban",
		},
		description: {
			fr: "Application Kanban fullstack avec **collaboration en temps réel**. Drag & drop des tâches entre colonnes, labels, priorités, dates d'échéance et synchronisation instantanée via **WebSockets**.",
			en: "Fullstack Kanban app with **real-time collaboration**. Drag & drop tasks across columns, labels, priorities, due dates and instant sync via **WebSockets**.",
		},
		highlights: {
			fr: [
				"Temps réel via Pusher (WebSockets)",
				"Drag & drop avec UI optimiste (zéro latence perçue)",
				"Authentification JWT + gestion multi-boards",
				"ORM Prisma avec PostgreSQL",
			],
			en: [
				"Real-time sync via Pusher (WebSockets)",
				"Drag & drop with optimistic UI (zero perceived latency)",
				"JWT auth + multi-board management",
				"Prisma ORM with PostgreSQL",
			],
		},
		tech: [
			"Next.js",
			"TypeScript",
			"React",
			"Tailwind CSS",
			"Prisma",
			"PostgreSQL",
			"Node.js",
			"Pusher",
			"WebSockets",
			"JWT",
		],
		screenshots: [
			"/demos/Flowboard/flowboard_1.webp",
			"/demos/Flowboard/flowboard_2.webp",
			"/demos/Flowboard/flowboard_3.webp",
			"/demos/Flowboard/flowboard_4.webp",
			"/demos/Flowboard/flowboard_5.webp",
		],
		liveUrl: "https://flowboard.zachary-miras.dev/",
		githubUrl: "https://github.com/Zachary-Miras/Flowboard",
	},
	{
		title: "Real Estate Platform",
		badge: undefined,
		subtitle: {
			fr: "Application Immobilière Moderne",
			en: "Modern Real Estate Web App",
		},
		description: {
			fr: "Plateforme immobilière interactive permettant de consulter des biens, afficher leur localisation sur **Google Maps** et contacter un conseiller.",
			en: "Interactive real estate platform to browse properties, view locations on **Google Maps**, and contact an advisor.",
		},
		highlights: {
			fr: [
				"Authentification sécurisée avec NextAuth",
				"Gestion des annonces via Prisma + MongoDB",
				"Intégration Google Maps",
				"Formulaire de contact via EmailJS",
			],
			en: [
				"Secure authentication with NextAuth",
				"Listings management via Prisma + MongoDB",
				"Google Maps integration",
				"Contact form via EmailJS",
			],
		},
		tech: [
			"Next.js",
			"React",
			"JavaScript",
			"Tailwind CSS",
			"MongoDB",
			"Prisma",
			"NextAuth",
			"Google Maps API",
			"EmailJS",
		],
		screenshots: [
			"/demos/Real-Estate/realestate-1.webp",
			"/demos/Real-Estate/realestate-2.webp",
			"/demos/Real-Estate/realestate-3.webp",
			"/demos/Real-Estate/realestate-4.webp",
			"/demos/Real-Estate/realestate-5.webp",
			"/demos/Real-Estate/realestate-6.webp",
			"/demos/Real-Estate/realestate-7.webp",
			"/demos/Real-Estate/realestate-8.webp",
			"/demos/Real-Estate/realestate-9.webp",
			"/demos/Real-Estate/realestate-10.webp",
			"/demos/Real-Estate/realestate-11.webp",
		],
		liveUrl: "https://realestate.zachary-miras.dev/",
		githubUrl: "https://github.com/Zachary-Miras/Real-Estate",
	},
	{
		title: "Library Management System",
		badge: {
			fr: "Projet de Licence",
			en: "Academic Project",
		},
		subtitle: {
			fr: "Système de Gestion de Bibliothèque Fullstack",
			en: "Fullstack Library Reservation System",
		},
		description: {
			fr: "Application web de gestion de bibliothèque permettant aux utilisateurs de consulter et **réserver des livres**. **Dashboard administrateur** et **gestion automatisée des retards**.",
			en: "Library management web app for users to browse and **reserve books**. **Admin dashboard** and **automated overdue management**.",
		},
		highlights: {
			fr: [
				"Backend REST en Flask",
				"Authentification JWT",
				"Réservation et gestion des retards",
				"Tâches planifiées avec APScheduler",
			],
			en: [
				"Flask REST backend",
				"JWT authentication",
				"Reservation and overdue management",
				"Scheduled tasks with APScheduler",
			],
		},
		tech: [
			"React",
			"Vite",
			"Material UI",
			"Axios",
			"Flask",
			"Python",
			"MongoDB",
			"JWT",
			"APScheduler",
			"REST API",
		],
		screenshots: [
			"/demos/Library/library-1.webp",
			"/demos/Library/library-2.webp",
			"/demos/Library/library-3.webp",
			"/demos/Library/library-4.webp",
			"/demos/Library/library-5.webp",
			"/demos/Library/library-6.webp",
		],
		liveUrl: null,
		githubUrl: null,
	},
];
