import { Fragment } from "react";

// Met en valeur des passages d'un texte : **gras** ou [[bleu]].
export default function Rich({ text }: { text: string }) {
	const parts = text.split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/g);

	return (
		<>
			{parts.map((part, i) => {
				if (part.startsWith("**") && part.endsWith("**")) {
					return (
						<strong key={i} className='pf-strong'>
							{part.slice(2, -2)}
						</strong>
					);
				}
				if (part.startsWith("[[") && part.endsWith("]]")) {
					return (
						<strong key={i} className='pf-accent'>
							{part.slice(2, -2)}
						</strong>
					);
				}
				return <Fragment key={i}>{part}</Fragment>;
			})}
		</>
	);
}
