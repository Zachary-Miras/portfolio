"use client";

import { useTranslation } from "@/context/LanguageContext";
import { Moon, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Theme = "dark" | "light";

export default function Navbar() {
	const { lang, toggleLang, t } = useTranslation();
	const [hidden, setHidden] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const lastY = useRef(0);

	// La barre se cache quand on descend et revient dès qu'on remonte
	useEffect(() => {
		lastY.current = window.scrollY;
		const onScroll = () => {
			const y = window.scrollY;
			const dy = y - lastY.current;
			if (Math.abs(dy) < 6) return;
			setHidden(y > 120 && dy > 0);
			setScrolled(y > 8);
			lastY.current = y;
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	const toggleTheme = () => {
		const next: Theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
		document.documentElement.dataset.theme = next;
		try {
			localStorage.setItem("theme", next);
		} catch {}
	};

	const links = [
		{ href: "#apropos", label: t.nav.about[lang] },
		{ href: "#projets", label: t.nav.projects[lang] },
		{ href: "#contact", label: t.nav.contact[lang] },
	];

	return (
		<>
			<span id='top' />
			<nav
				className='pf-x'
				onFocus={() => setHidden(false)}
				style={{
					position: "sticky",
					top: 0,
					zIndex: 50,
					display: "flex",
					alignItems: "center",
					flexWrap: "wrap",
					gap: 28,
					paddingTop: 16,
					paddingBottom: 16,
					fontSize: 16,
					background: scrolled ? "var(--nav-bg)" : "transparent",
					backdropFilter: scrolled ? "blur(12px)" : "none",
					WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
					borderBottom: `1px solid ${scrolled ? "var(--surface-2)" : "transparent"}`,
					transform: hidden ? "translateY(-100%)" : "none",
					transition: "transform 250ms ease, background 200ms ease",
				}}>
				<a
					href='#top'
					style={{ fontWeight: 700, fontSize: 21, textDecoration: "none", marginRight: "auto" }}>
					zachary<span style={{ color: "var(--accent)" }}>.</span>
				</a>
				<div className='pf-nav-links' style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
					{links.map((l) => (
						<a key={l.href} href={l.href} className='pf-link' style={{ textDecoration: "none" }}>
							{l.label}
						</a>
					))}
				</div>
				<div className='pf-nav-ctrl' style={{ display: "flex", gap: 8, alignItems: "center" }}>
					<button
						type='button'
						onClick={toggleLang}
						aria-label={`FR · EN — ${t.nav.lang[lang]}`}
						style={{
							display: "flex",
							gap: 6,
							padding: "8px 14px",
							borderRadius: 6,
							border: 0,
							background: "var(--surface)",
							color: "var(--ink)",
							fontFamily: "inherit",
							fontSize: 14,
							cursor: "pointer",
						}}>
						<span style={{ fontWeight: lang === "fr" ? 700 : 400, color: lang === "fr" ? "var(--ink)" : "var(--faint)" }}>FR</span>
						<span style={{ color: "var(--faint)" }}>·</span>
						<span style={{ fontWeight: lang === "en" ? 700 : 400, color: lang === "en" ? "var(--ink)" : "var(--faint)" }}>EN</span>
					</button>
					<button
						type='button'
						onClick={toggleTheme}
						aria-label={t.nav.theme[lang]}
						style={{
							width: 36,
							height: 36,
							borderRadius: 6,
							border: 0,
							background: "var(--surface)",
							color: "var(--ink)",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							cursor: "pointer",
						}}>
						<Sun size={16} className='pf-icon-sun' />
						<Moon size={16} className='pf-icon-moon' />
					</button>
				</div>
			</nav>
		</>
	);
}
