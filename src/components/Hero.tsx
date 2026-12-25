"use client";

import Rich from "@/components/Rich";
import { useTranslation } from "@/context/LanguageContext";

export default function Hero() {
	const { lang, t } = useTranslation();

	return (
		<>
			<header
				className='pf-x'
				style={{
					paddingTop: "clamp(40px, 7vw, 96px)",
					paddingBottom: "clamp(48px, 6vw, 80px)",
					display: "flex",
					flexDirection: "column",
					gap: 28,
					maxWidth: 1100,
				}}>
				<div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
					<span style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 18, color: "var(--faint)" }}>
						<span style={{ width: 9, height: 9, borderRadius: "50%", background: "var(--accent)" }} />
						{t.hero.hello[lang]}
					</span>
					<span
						style={{
							fontSize: 14,
							fontWeight: 600,
							padding: "6px 14px",
							borderRadius: 6,
							background: "var(--surface)",
						}}>
						<span className='pf-wide'>{t.hero.status[lang]}</span>
						<span className='pf-narrow'>{t.hero.statusShort[lang]}</span>
					</span>
				</div>
				<h1
					style={{
						margin: 0,
						fontSize: "clamp(36px, 5.6vw, 80px)",
						fontWeight: 600,
						lineHeight: 1.02,
						letterSpacing: "-0.02em",
						textWrap: "balance",
					}}>
					{t.hero.titleStart[lang]}
					<span style={{ color: "var(--accent)" }}>{t.hero.titleAccent[lang]}</span>
					{t.hero.titleEnd[lang]}
				</h1>
				<p style={{ margin: 0, fontSize: 19, lineHeight: 1.6, color: "var(--muted)", maxWidth: "56ch", textWrap: "pretty" }}>
					<Rich text={t.hero.lede[lang]} />
				</p>
				<div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
					<a
						href='#projets'
						style={{
							padding: "14px 24px",
							borderRadius: 6,
							background: "var(--inv-bg)",
							color: "var(--inv-ink)",
							textDecoration: "none",
							fontWeight: 600,
						}}>
						{t.hero.ctaProjects[lang]}
					</a>
					<a
						href='#contact'
						style={{
							padding: "14px 24px",
							borderRadius: 6,
							border: "1.5px solid var(--ink)",
							textDecoration: "none",
							fontWeight: 600,
						}}>
						{t.hero.ctaContact[lang]}
					</a>
					<a
						href='/CV-Zachary-Miras.pdf'
						target='_blank'
						rel='noopener'
						style={{
							padding: "14px 24px",
							borderRadius: 6,
							border: "1.5px solid var(--ink)",
							textDecoration: "none",
							fontWeight: 600,
						}}>
						{t.hero.ctaCv[lang]} ↗
					</a>
				</div>
			</header>

			<section className='pf-x'>
				<div className='pf-facts'>
					{t.facts.map((f) => (
						<div key={f.label.fr} style={{ display: "flex", flexDirection: "column", gap: 4, padding: "20px 24px" }}>
							<span style={{ fontSize: 14, color: "var(--faint)" }}>{f.label[lang]}</span>
							<span style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.01em" }}>{f.value[lang]}</span>
							<span style={{ fontSize: 15, color: "var(--muted)" }}>{f.sub[lang]}</span>
						</div>
					))}
				</div>
			</section>
		</>
	);
}
