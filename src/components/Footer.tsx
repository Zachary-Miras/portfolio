"use client";

import { useTranslation } from "@/context/LanguageContext";

export default function Footer() {
	const { lang, t } = useTranslation();

	return (
		<footer
			className='pf-x'
			style={{
				paddingBottom: 32,
				display: "flex",
				justifyContent: "space-between",
				gap: 16,
				flexWrap: "wrap",
				fontSize: 14,
				color: "var(--faint)",
			}}>
			<span>
				© {new Date().getFullYear()} Zachary Miras. {t.footer.rights[lang]}
			</span>
			<a href='#top' className='pf-link' style={{ textDecoration: "none" }}>
				↑ {t.footer.top[lang]}
			</a>
		</footer>
	);
}
