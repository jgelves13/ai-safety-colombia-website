import type { Metadata } from "next";
import SiteFooter from "@/components/site-footer";
import { GlobalSouthHackathon } from "@/components/global-south-hackathon";
import { PAGE_SHELL } from "@/components/ui";
import { alternativas } from "@/lib/idiomas";
import { openGraph } from "@/lib/metadatos";

const RUTA = "/en/globalsouthaishackathon";

export const metadata: Metadata = {
  title: "AI Safety Hackathon 2026 · Bogotá + Online",
  description:
    "Global South AI Safety Hackathon, June 19-21 2026. In-person hub in Bogotá or online. Technical research, governance, AI security tracks. Co-hosted with Apart Research.",
  alternates: { canonical: RUTA, languages: alternativas(RUTA) },
  openGraph: { ...openGraph("en", RUTA), images: ["/globalsouth/og/hackathon-en.png"] },
};

export default function GlobalSouthHackathonPage() {
  return (
    <main className={PAGE_SHELL}>
      <GlobalSouthHackathon locale="en" />
      <SiteFooter idioma="en" />
    </main>
  );
}
