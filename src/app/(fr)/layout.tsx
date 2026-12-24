import RootDocument from "@/app/RootDocument";
import { siteMetadata } from "@/data/metadata";
import type { ReactNode } from "react";

export const metadata = siteMetadata("fr");

export default function FrenchLayout({ children }: { children: ReactNode }) {
	return <RootDocument lang='fr'>{children}</RootDocument>;
}
