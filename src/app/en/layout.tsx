import RootDocument from "@/app/RootDocument";
import { siteMetadata } from "@/data/metadata";
import type { ReactNode } from "react";

export const metadata = siteMetadata("en");

export default function EnglishLayout({ children }: { children: ReactNode }) {
	return <RootDocument lang='en'>{children}</RootDocument>;
}
