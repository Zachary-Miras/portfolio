import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import { type Lang, LanguageProvider } from "@/context/LanguageContext";

export default function Portfolio({ lang }: { lang: Lang }) {
	return (
		<LanguageProvider initialLang={lang}>
			<Navbar />
			<main>
				<Hero />
				<About />
				<Projects />
				<Contact />
			</main>
			<Footer />
		</LanguageProvider>
	);
}
