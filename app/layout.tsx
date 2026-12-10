import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { courseTitle } from "./content";

const title = `${courseTitle} | BrevenLaw`;
const description = "Aprenda a aplicar a LGPD no setor público em 8 módulos, com 23 vídeos, 12 casos práticos e um plano de adequação de 90 dias.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "pt_BR", type: "website", siteName: "BrevenLaw" },
  twitter: { card: "summary", title, description },
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
