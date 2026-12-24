"use client";

import Rich from "@/components/Rich";
import { useTranslation } from "@/context/LanguageContext";
import { projects } from "@/data/projects";
import Image from "next/image";
import { type CSSProperties, Fragment, type MouseEvent, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

const SLIDE_MS = 1500;

function canAutoplay() {
	if (typeof window === "undefined" || !window.matchMedia) return false;
	return (
		window.matchMedia("(hover: hover)").matches &&
		!window.matchMedia("(prefers-reduced-motion: reduce)").matches
	);
}

export default function Projects() {
	const { lang, t } = useTranslation();
	const [sel, setSel] = useState(0);
	const [slide, setSlide] = useState(0);
	const timer = useRef<ReturnType<typeof setInterval> | null>(null);
	// Passe à vrai dès que l'utilisateur choisit lui-même une capture
	const manual = useRef(false);
	// Ligne choisie et sa position à l'écran, avant que l'aperçu change de place
	const picked = useRef<{ row: HTMLElement; top: number } | null>(null);

	const stop = useCallback(() => {
		if (timer.current) clearInterval(timer.current);
		timer.current = null;
	}, []);

	const start = useCallback(
		(count: number) => {
			stop();
			if (count <= 1 || manual.current) return;
			timer.current = setInterval(() => setSlide((s) => (s + 1) % count), SLIDE_MS);
		},
		[stop],
	);

	useEffect(() => stop, [stop]);

	// Sur une colonne, l'aperçu s'ouvre sous la ligne choisie : elle reste en place, puis remonte en haut de l'écran
	useLayoutEffect(() => {
		if (!picked.current) return;
		const { row, top } = picked.current;
		picked.current = null;
		window.scrollBy({ top: row.getBoundingClientRect().top - top, behavior: "instant" });
		row.scrollIntoView();
	}, [sel]);

	// Défilement automatique tant que la souris est sur le projet choisi ou sur son aperçu
	const play = (i: number) => {
		if (canAutoplay()) start(projects[i].screenshots.length);
	};

	const select = (i: number, e: MouseEvent<HTMLElement>) => {
		if (sel === i) return;
		stop();
		manual.current = false;
		// Même seuil que le passage sur une colonne dans globals.css
		if (window.matchMedia("(max-width: 900px)").matches) {
			picked.current = { row: e.currentTarget, top: e.currentTarget.getBoundingClientRect().top };
		}
		setSel(i);
		setSlide(0);
		// detail vaut 0 quand le clic vient du clavier : la souris n'est pas sur la ligne
		if (e.detail > 0) play(i);
	};

	const goTo = (j: number) => {
		stop();
		manual.current = true;
		setSlide(j);
	};

	const next = () => {
		const count = projects[sel].screenshots.length;
		if (count <= 1) return;
		goTo((slide + 1) % count);
	};

	const P = projects[sel];
	const n = P.screenshots.length;
	const cur = slide;

	const preview = (
		<div className='pf-preview' style={{ display: "flex", flexDirection: "column", gap: 16 }}>
			<button
				type='button'
				aria-label={`${P.title} — ${cur + 1} / ${n} · ${t.projects.next[lang]}`}
				onMouseEnter={() => play(sel)}
				onMouseLeave={stop}
				onClick={next}
				style={{
					display: "block",
					width: "100%",
					padding: 0,
					margin: 0,
					font: "inherit",
					position: "relative",
					aspectRatio: "16 / 10",
					borderRadius: 10,
					border: "8px solid var(--inv-bg)",
					overflow: "hidden",
					background: "var(--surface-2)",
					cursor: "pointer",
				}}>
				{P.screenshots.map((src, j) => (
					<Image
						key={src}
						src={src}
						alt=''
						aria-hidden='true'
						fill
						sizes='(max-width: 900px) 100vw, 45vw'
						style={{ objectFit: "cover", objectPosition: "top", transition: "opacity 500ms", opacity: j === cur ? 1 : 0 }}
					/>
				))}
			</button>
			<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
				<div className='pf-dots'>
					{P.screenshots.map((src, j) => (
						<button
							key={src}
							type='button'
							className='pf-dot'
							onClick={() => goTo(j)}
							aria-label={`${t.projects.screenshot[lang]} ${j + 1} / ${n}`}
							aria-current={j === cur}
						/>
					))}
				</div>
				<span style={{ flex: "none", fontSize: 13, color: "var(--faint)", fontVariantNumeric: "tabular-nums" }}>
					{cur + 1} / {n}
				</span>
			</div>
		</div>
	);

	const detail = (
		<div className='pf-detail' style={{ display: "flex", flexDirection: "column", gap: 14, padding: "4px 4px 0" }}>
			<div className='pf-detail-head'>
				<span className='pf-detail-title' style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.01em" }}>
					{P.title}
				</span>
				{P.badge && (
					<span
						className='pf-badge'
						style={{
							fontSize: 13,
							fontWeight: 600,
							padding: "4px 12px",
							borderRadius: 6,
							background: "var(--surface)",
							color: "var(--accent)",
						}}>
						{P.badge[lang]}
					</span>
				)}
			</div>
			<p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "var(--muted)", textWrap: "pretty" }}>
				<Rich text={P.description[lang]} />
			</p>
			<div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
				{P.highlights[lang].map((h) => (
					<div key={h} style={{ display: "flex", gap: 12, alignItems: "baseline", fontSize: 15, lineHeight: 1.5 }}>
						<span
							aria-hidden='true'
							style={{
								flex: "none",
								width: 7,
								height: 7,
								borderRadius: "50%",
								background: "var(--accent)",
								transform: "translateY(-2px)",
							}}
						/>
						<span>{h}</span>
					</div>
				))}
			</div>
			<span style={{ fontSize: 14, lineHeight: 1.6, color: "var(--faint)" }}>{P.tech.join(" · ")}</span>
		</div>
	);

	return (
		<section id='projets' className='pf-x pf-section' style={{ display: "flex", flexDirection: "column", gap: 28 }}>
			<h2 className='pf-h2'>{t.projects.title[lang]}</h2>
			<div className='pf-projects' style={{ "--rows": projects.length } as CSSProperties}>
				{projects.map((p, i) => {
					const on = sel === i;
					return (
						<Fragment key={p.title}>
							<div
								className={on ? "pf-row pf-row-on" : "pf-row"}
								onMouseEnter={() => on && play(i)}
								onMouseLeave={stop}
								onClick={(e) => select(i, e)}>
								<span
									style={{
										width: 36,
										height: 36,
										borderRadius: "50%",
										display: "flex",
										alignItems: "center",
										justifyContent: "center",
										fontWeight: 700,
										background: on ? "var(--accent)" : "var(--bg)",
										color: on ? "var(--on-accent)" : "var(--ink)",
										transition: "background 250ms",
									}}>
									{i + 1}
								</span>
								<div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
									{/* Le clic remonte à la ligne : ce bouton la rend utilisable au clavier */}
									<button
										type='button'
										aria-expanded={on}
										style={{
											alignSelf: "flex-start",
											padding: 0,
											margin: 0,
											border: 0,
											background: "none",
											font: "inherit",
											fontSize: 24,
											fontWeight: 700,
											letterSpacing: "-0.01em",
											lineHeight: 1.15,
											color: "inherit",
											textAlign: "left",
											cursor: "pointer",
										}}>
										{p.title}
									</button>
									<span style={{ fontSize: 15, lineHeight: 1.4, color: on ? "var(--inv-muted)" : "var(--faint)" }}>
										{p.subtitle[lang]} · {p.tech.slice(0, 3).join(", ")}
									</span>
								</div>
								<div className='pf-row-links'>
									{p.liveUrl ? (
										<a href={p.liveUrl} target='_blank' rel='noopener noreferrer' className='pf-link' style={{ textDecoration: "none" }}>
											{t.projects.demo[lang]} ↗
										</a>
									) : (
										<span style={{ color: on ? "var(--inv-muted)" : "var(--faint)" }}>{t.projects.notDeployed[lang]}</span>
									)}
									{p.githubUrl && (
										<a
											href={p.githubUrl}
											target='_blank'
											rel='noopener noreferrer'
											className='pf-link'
											style={{ textDecoration: "none", opacity: 0.75 }}>
											{t.projects.code[lang]}
										</a>
									)}
								</div>
							</div>
							{on && preview}
							{on && detail}
						</Fragment>
					);
				})}
			</div>
		</section>
	);
}
