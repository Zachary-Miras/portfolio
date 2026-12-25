"use client";

import { useTranslation } from "@/context/LanguageContext";
import { FormEvent, useEffect, useRef, useState } from "react";

const EMAIL = "zmiras72@gmail.com";

export default function Contact() {
	const { lang, t } = useTranslation();
	const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
	const [mailto, setMailto] = useState(`mailto:${EMAIL}`);
	const okTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => () => {
		if (okTimer.current) clearTimeout(okTimer.current);
	}, []);

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (okTimer.current) clearTimeout(okTimer.current);
		const form = e.currentTarget;
		const data = new FormData(form);
		const name = String(data.get("name") ?? "");
		const email = String(data.get("email") ?? "");
		const message = String(data.get("message") ?? "");
		setMailto(
			`mailto:${EMAIL}?subject=${encodeURIComponent(`Portfolio — message de ${name}`)}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`,
		);
		setStatus("sending");

		try {
			const res = await fetch("https://formspree.io/f/mkovqyyr", {
				method: "POST",
				body: data,
				headers: { Accept: "application/json" },
			});
			if (!res.ok) throw new Error("send failed");
			form.reset();
			setStatus("success");
			okTimer.current = setTimeout(() => setStatus("idle"), 6000);
		} catch {
			setStatus("error");
		}
	};

	const label: React.CSSProperties = {
		display: "flex",
		flexDirection: "column",
		gap: 8,
		fontSize: 14,
		color: "var(--inv-muted)",
	};

	const pill: React.CSSProperties = {
		padding: "10px 18px",
		borderRadius: 6,
		border: "1.5px solid var(--inv-muted)",
		color: "var(--inv-ink)",
		textDecoration: "none",
		fontSize: 15,
		fontWeight: 600,
	};

	return (
		<section id='contact' className='pf-x pf-section' style={{ paddingBottom: "clamp(40px, 5vw, 64px)" }}>
			<div
				style={{
					display: "flex",
					flexWrap: "wrap",
					gap: "clamp(32px, 5vw, 72px)",
					padding: "clamp(28px, 5vw, 64px)",
					borderRadius: 12,
					background: "var(--inv-bg)",
					color: "var(--inv-ink)",
				}}>
				<div style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: 20 }}>
					<h2
						style={{
							margin: 0,
							fontSize: "clamp(38px, 5vw, 68px)",
							fontWeight: 700,
							lineHeight: 1,
							letterSpacing: "-0.03em",
							textWrap: "balance",
						}}>
						{t.contact.title[lang]}
					</h2>
					<p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: "var(--inv-muted)", maxWidth: "42ch" }}>
						{t.contact.subtitle[lang]}
					</p>
					<a
						href={`mailto:${EMAIL}`}
						style={{
							alignSelf: "flex-start",
							fontSize: "clamp(20px, 2.2vw, 28px)",
							fontWeight: 700,
							textDecoration: "underline",
							textDecorationColor: "var(--accent)",
							textDecorationThickness: 3,
							textUnderlineOffset: 7,
						}}>
						{EMAIL}
					</a>
					<div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 8 }}>
						<a href='https://github.com/Zachary-Miras' target='_blank' rel='noopener noreferrer' style={pill}>
							GitHub ↗
						</a>
						<a href='https://www.linkedin.com/in/zachary-miras/' target='_blank' rel='noopener noreferrer' style={pill}>
							LinkedIn ↗
						</a>
						<a href='/CV-Zachary-Miras.pdf' target='_blank' rel='noopener' style={pill}>
							{t.hero.ctaCv[lang]} ↗
						</a>
					</div>
				</div>

				<form onSubmit={handleSubmit} style={{ flex: "1 1 380px", display: "flex", flexDirection: "column", gap: 14 }}>
					<div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
						<label style={{ ...label, flex: "1 1 180px" }}>
							{t.contact.name[lang]}
							<input className='pf-field' required name='name' placeholder={t.contact.phName[lang]} />
						</label>
						<label style={{ ...label, flex: "1 1 180px" }}>
							{t.contact.email[lang]}
							<input className='pf-field' required type='email' name='email' placeholder={t.contact.phEmail[lang]} />
						</label>
					</div>
					<label style={label}>
						{t.contact.message[lang]}
						<textarea
							className='pf-field'
							required
							name='message'
							rows={5}
							placeholder={t.contact.phMessage[lang]}
							style={{ lineHeight: 1.55, resize: "vertical" }}
						/>
					</label>
					<div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", marginTop: 4 }}>
						<button
							type='submit'
							disabled={status === "sending"}
							style={{
								padding: "14px 26px",
								borderRadius: 6,
								border: 0,
								background: "var(--inv-ink)",
								color: "var(--inv-bg)",
								fontFamily: "inherit",
								fontSize: 16,
								fontWeight: 700,
								cursor: "pointer",
							}}>
							{status === "sending" ? t.contact.sending[lang] : `${t.contact.send[lang]} →`}
						</button>
						<div aria-live='polite'>
							{status === "success" && <span style={{ fontSize: 15, fontWeight: 600 }}>{t.contact.success[lang]}</span>}
							{status === "error" && (
								<span style={{ fontSize: 15, lineHeight: 1.5 }}>
									{t.contact.error[lang]}{" "}
									<a
										href={mailto}
										style={{ fontWeight: 700, textDecorationColor: "var(--accent)", textUnderlineOffset: 4 }}>
										{t.contact.errorLink[lang]}
									</a>
								</span>
							)}
						</div>
					</div>
				</form>
			</div>
		</section>
	);
}
