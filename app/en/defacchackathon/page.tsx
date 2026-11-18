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
    "Saturday, November 14, 2026 at Universidad de los Andes, Bogotá. One day to build an AI-powered defense protecting systems, people, or data. COP 2,000,000 in cash prizes.",
  alternates: { canonical: "/en/defacchackathon", languages: alternativas("/en/defacchackathon") },
  openGraph: openGraph("en", "/en/defacchackathon"),
};

export default async function EnglishDefAccHackathonPage() {
  return <DefAccPage idioma="en" proyectos={await tarjetasDefAcc("en", NOMBRES_TRACKS)} />;
}
