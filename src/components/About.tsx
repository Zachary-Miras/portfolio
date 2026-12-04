"use client";

import Rich from "@/components/Rich";
import { useTranslation } from "@/context/LanguageContext";

export default function About() {
	const { lang, t } = useTranslation();

	return (
		<section id='apropos' className='pf-x pf-section'>
			<div style={{ display: "flex", flexWrap: "wrap", gap: "clamp(32px, 5vw, 72px)" }}>
				<div style={{ flex: "1.15 1 420px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
					<h2 className='pf-h2'>{t.about.pathTitle[lang]}</h2>
					<div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 28, paddingLeft: 30 }}>
						<span
							aria-hidden='true'
							style={{
								position: "absolute",
								left: 6,
								top: 10,
								bottom: 10,
								width: 2,
								borderRadius: 2,
								background: "var(--surface-2)",
							}}
						/>
						{t.timeline.map((e) => (
							<div key={e.title.fr} style={{ position: "relative", display: "flex", flexDirection: "column", gap: 4 }}>
								<span
									aria-hidden='true'
									style={{
										position: "absolute",
										left: -30,
										top: 5,
										width: 14,
										height: 14,
										borderRadius: "50%",
										background: "var(--bg)",
										border: "3px solid var(--accent)",
										boxSizing: "border-box",
									}}
								/>
								<span style={{ fontSize: 14, fontWeight: 600, color: "var(--accent)" }}>{e.date[lang]}</span>
								<span style={{ fontSize: 19, fontWeight: 700, lineHeight: 1.3 }}>{e.title[lang]}</span>
								<div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 10 }}>
									{e.children.map((c) => (
										<div
											key={c.title.fr}
											style={{
												display: "flex",
												flexDirection: "column",
												gap: 4,
												padding: "16px 18px",
												borderRadius: 8,
												background: "var(--surface)",
											}}>
											<span style={{ fontSize: 13, fontWeight: 600, color: "var(--accent)" }}>{c.date[lang]}</span>
											<span style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.3 }}>{c.title[lang]}</span>
											<ul style={{ margin: "4px 0 0", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 6 }}>
												{c.bullets[lang].map((b) => (
													<li
														key={b}
														style={{ display: "flex", gap: 10, alignItems: "baseline", fontSize: 15, lineHeight: 1.5, color: "var(--muted)" }}>
														<span aria-hidden='true' style={{ flex: "none", color: "var(--accent)", fontWeight: 700 }}>
															–
														</span>
														<span>
														<Rich text={b} />
														</span>
													</li>
												))}
											</ul>
										</div>
									))}
								</div>
							</div>
						))}
					</div>
				</div>

				<div
					className='pf-stack-col'
					style={{ flex: "1 1 420px", alignSelf: "flex-start", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
					<h2 className='pf-h2'>{t.about.stackTitle[lang]}</h2>
					<div className='pf-stack'>
						{t.stack.map((c) => (
							<div key={c.label.fr} className='pf-stack-row'>
								<span
									style={{
										fontSize: 13,
										fontWeight: 600,
										letterSpacing: "0.06em",
										textTransform: "uppercase",
										color: "var(--faint)",
									}}>
									{c.label[lang]}
								</span>
								<ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexWrap: "wrap", gap: 6 }}>
									{c.items.map((it) => (
										<li
											key={it}
											style={{ fontSize: 14, lineHeight: 1, padding: "7px 10px", borderRadius: 6, background: "var(--surface-2)" }}>
											{it}
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
