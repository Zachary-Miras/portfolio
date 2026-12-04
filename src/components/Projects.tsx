"use client";

import Rich from "@/components/Rich";
import { useTranslation } from "@/context/LanguageContext";
import { projects } from "@/data/projects";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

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

	// Clic, toucher ou clavier : sélection sans défilement automatique
	const select = (i: number) => {
		if (sel === i) return;
		stop();
		manual.current = false;
		setSel(i);
		setSlide(0);
	};

	// Survol : sélection + défilement automatique, repris là où il s'était arrêté
	const pick = (i: number) => {
		if (!canAutoplay()) return select(i);
		if (sel !== i) {
			manual.current = false;
			setSel(i);
			setSlide(0);
		}
		start(projects[i].screenshots.length);
	};

	// En quittant la zone, on met en pause sans revenir à la première capture
	const leave = () => stop();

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

	return (
		<section id='projets' className='pf-x pf-section' style={{ display: "flex", flexDirection: "column", gap: 28 }}>
			<h2 className='pf-h2'>{t.projects.title[lang]}</h2>
			<div className='pf-projects'>
				<div className='pf-list' onMouseLeave={leave} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
					{projects.map((p, i) => {
						const on = sel === i;
						return (
							<div
								key={p.title}
								className='pf-row'
								onMouseEnter={() => pick(i)}
								onClick={() => select(i)}
								style={{
									background: on ? "var(--inv-bg)" : "var(--surface)",
									color: on ? "var(--inv-ink)" : "var(--ink)",
								}}>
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
									<button
										type='button'
										onClick={() => select(i)}
										onFocus={() => select(i)}
										aria-pressed={on}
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
						);
					})}
				</div>

				<div className='pf-preview' style={{ display: "flex", flexDirection: "column", gap: 16 }}>
					<button
						type='button'
						aria-label={`${P.title} — ${cur + 1} / ${n} · ${t.projects.next[lang]}`}
						onMouseEnter={() => pick(sel)}
						onMouseLeave={leave}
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
								priority={sel === 0 && j === 0}
								style={{ objectFit: "cover", objectPosition: "top", transition: "opacity 500ms", opacity: j === cur ? 1 : 0 }}
							/>
						))}
					</button>
					<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
						<div style={{ display: "flex", alignItems: "center", margin: "-8px -2.5px" }}>
							{P.screenshots.map((src, j) => (
								<button
									key={src}
									type='button'
									onClick={() => goTo(j)}
									aria-label={`${t.projects.screenshot[lang]} ${j + 1} / ${n}`}
									aria-current={j === cur}
									style={{ padding: "8px 2.5px", margin: 0, border: 0, background: "none", cursor: "pointer" }}>
									<span
										style={{
											display: "block",
											height: 8,
											width: j === cur ? 22 : 8,
											borderRadius: 999,
											background: j === cur ? "var(--accent)" : "var(--surface-2)",
											transition: "all 300ms",
										}}
									/>
								</button>
							))}
						</div>
						<span style={{ fontSize: 13, color: "var(--faint)", fontVariantNumeric: "tabular-nums" }}>
							{cur + 1} / {n}
						</span>
					</div>
				</div>

				<div className='pf-detail' style={{ display: "flex", flexDirection: "column", gap: 14, padding: "4px 4px 0" }}>
					<div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
						<span style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.01em" }}>{P.title}</span>
						{P.badge && (
							<span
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
			</div>
		</section>
	);
}
