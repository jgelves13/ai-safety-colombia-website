import type { Metadata } from "next";
import DefAccPage from "@/components/defacc-page";
import { NOMBRES_TRACKS } from "@/lib/defacc-revision";
import { tarjetasDefAcc } from "@/lib/defacc-proyectos";
import { alternativas } from "@/lib/idiomas";
import { openGraph } from "@/lib/metadatos";

/* Lee los proyectos publicados en cada visita, como la versión en español. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Defensive Acceleration Hackathon · AI Safety Colombia × IEEE CS Uniandes",
  description:
    "Sábado, 14 de novembro de 2026 na Universidad de los Andes, Bogotá. Um dia para construir uma defesa com IA para proteger sistemas, pessoas ou dados. COP 2.000.000 em prêmios.",
  alternates: { canonical: "/pt/defacchackathon", languages: alternativas("/pt/defacchackathon") },
  openGraph: openGraph("pt", "/pt/defacchackathon"),
};

export default async function PortugueseDefAccHackathonPage() {
  return <DefAccPage idioma="pt" proyectos={await tarjetasDefAcc("pt", NOMBRES_TRACKS)} />;
}
