import type { Metadata } from "next";
import Link from "next/link";
import CtaPanel from "@/components/cta-panel";
import SiteFooter from "@/components/site-footer";
import DefaccEnInvestigacion from "@/components/defacc-en-investigacion";
import SiteHeader from "@/components/site-header";
import { CTA_LINK, CTA_LINK_PRIMARY, HERO_CORNER_CLASS, HERO_INNER, HERO_SECTION, PAGE_SHELL } from "@/components/ui";
import { alternativas } from "@/lib/idiomas";
import { EVENTOS } from "@/lib/hackatones-pasados";
import { PORTADAS } from "@/lib/portadas";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Research",
  description:
    "What the members of AI Safety Colombia publish: peer-reviewed articles, working papers, research reports and the output of our hackathons.",
  alternates: { canonical: "/en/research", languages: alternativas("/en/research") },
};

/* Publicaciones en las que alguien de la comunidad aparece como autor.
   `miembros` marca en negrilla a quien es de acá dentro de la lista de autores,
   que se transcribe completa y en el orden en que la publicó el editor. Los
   títulos van como los publicó cada editor, sin traducir. */
const PUBLICACIONES = [
  {
    titulo: "AI Benefit-Sharing Framework: Balancing Access and Safety",
    tipo: "Working paper",
    editor: "Oxford Martin AI Governance Initiative, University of Oxford",
    fecha: "December 2025",
    autores: [
      "Sumaya Nur Adan",
      "Joanna Wiaterek",
      "Varun Sen Bahl",
      "Ima Bello",
      "Camila Beltran",
      "Tobias Dierks",
      "Luise Eder",
      "Liam Epstein",
      "Abra Ganz",
      "Natalie Kiilu",
      "Marianne Lu",
      "Chinasa T. Okolo",
      "Sydney Reis",
      "Said Saillant",
      "Krishna Sharma",
      "Marjia Siddik",
      "Jan Pieter Snoeij",
      "José Jaime Villalobos",
      "Anna Yelizarova",
    ],
    miembros: ["Camila Beltran"],
    body: "It proposes a framework for sharing the benefits of AI without lowering the safety standard. It rests on three pieces: redistributing part of the economic returns, sharing technology and technical capacity, and containing the spread of dangerous capabilities. The underlying argument is that current governance does not settle who gets access to those benefits, and that countries of the global majority are the ones left out.",
    href: "https://aigi.ox.ac.uk/publications/ai-benefit-sharing-framework-balancing-access-and-safety/",
  },
  {
    titulo: "Approximating Human Preferences Using a Multi-Judge Learned System",
    tipo: "Workshop paper",
    editor: "arXiv. Accepted at two NeurIPS 2025 workshops: Reliable ML from Unreliable Data and Latinx in AI",
    fecha: "October 2025",
    autores: [
      "Eitán Sprejer",
      "Fernando Avalos",
      "Augusto Bernardi",
      "Jose Pedro Brito de Azevedo Faustino",
      "Jacob Haimes",
      "Narmeen Fatimah Oozeer",
    ],
    miembros: ["Fernando Avalos"],
    body: "Language models are increasingly used as judges that grade the answers of other models. The problem is that they grade badly: they shift criteria depending on how the rubric is worded, they carry biases and they are unstable. The paper proposes not trusting a single judge but combining several, each with its own rubric, and learning how much each one weighs. The resulting system shows which judge weighed most in each decision, so you can check why it graded the way it did.",
    href: "https://arxiv.org/abs/2510.25884",
  },
  {
    titulo: "La securitización de la inteligencia artificial: un análisis de sus impulsores y sus consecuencias",
    tipo: "Peer-reviewed article",
    editor: "Revista de Estudios Sociales no. 93, Universidad de los Andes",
    fecha: "July 2025",
    autores: ["Mónica A. Ulloa Ruiz", "Guillem Bas Graells"],
    miembros: ["Mónica A. Ulloa Ruiz"],
    body: "It studies what happens when artificial intelligence is framed in the United States as a matter of national security. The authors review twenty-five public statements from government agencies, technical organisations and the press, and find two ways of posing the problem: one speaks of threats, points at a specific adversary and serves to justify exceptional measures; the other speaks of risks and fits inside ordinary regulation. The conclusion is that the second sustains long-term cooperation better.",
    href: "https://revistas.uniandes.edu.co/index.php/res/article/view/10754",
  },
];

// Sección de publicaciones de la comunidad: oculta por ahora (poner en true para volver a mostrarla).
const MOSTRAR_PUBLICACIONES = false;

const ENLACE =
  "text-aisc-forest transition-colors hover:text-aisc-coral";

export default function Research() {
  return (
    <main lang="en" className={PAGE_SHELL}>
      <section className={HERO_SECTION}>
        <img
          alt=""
          aria-hidden="true"
          loading="lazy"
          width="1697"
          height="1415"
          decoding="async"
          className={HERO_CORNER_CLASS}
          style={{ color: "transparent" }}
          src="/aisc/patterns/aisc-hero-investigacion.svg"
        />
        <SiteHeader active="/en/research" />
        <div className={HERO_INNER}>
          <div className="flex max-w-[760px] flex-col gap-5">
            <h1 className="text-display-1 md:text-display-1-lg text-balance text-aisc-sand">Research</h1>
            <p className="text-body md:text-body-lg max-w-[660px] text-aisc-sand/90">
              Here is what the people in the community publish: peer-reviewed articles, working papers, research
              reports and the output of our hackathons.
            </p>
          </div>
        </div>
      </section>

      {MOSTRAR_PUBLICACIONES && (
      <section id="publicaciones" className="bg-aisc-cream">
        <div className="mx-auto w-full max-w-[1448px] px-8 md:px-16 pt-14 pb-14 md:pb-16">
          <div aria-hidden="true" className="h-px w-full flex-none bg-aisc-forest-deep" />
          <div className="grid grid-cols-1 gap-8 pt-5 pb-12 md:gap-10 md:pt-7 md:pb-14 lg:grid-cols-[minmax(0,1fr)_minmax(400px,0.95fr)] lg:gap-10">
            <h2 className="text-display-2 md:text-display-2-lg text-balance">Publications from the community</h2>
            <div className="text-body md:text-body-lg flex flex-col gap-4 text-aisc-ink">
              <p>
                The list is open. If you are part of the community and you published something,{" "}
                <a className={ENLACE} href="mailto:equipo@aisafetycolombia.org">
                  write to us
                </a>{" "}
                and we will add it.
              </p>
            </div>
          </div>
          <ul className="grid grid-cols-1 gap-[10px]">
            {PUBLICACIONES.map((p) => (
              <li className="flex" key={p.href}>
                <a
                  className="focus-visible:outline-aisc-forest grid w-full grid-cols-1 gap-6 rounded-lg border border-aisc-ink bg-aisc-cream p-6 transition-colors hover:bg-aisc-sand focus-visible:outline-2 focus-visible:outline-offset-[3px] md:p-7 lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)] lg:gap-10 lg:p-8"
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-kicker text-aisc-forest">{p.tipo}</span>
                    <span className="text-meta text-aisc-muted">{p.editor}</span>
                    <span className="text-meta text-aisc-muted">{p.fecha}</span>
                    {PORTADAS[p.href] ? (
                      <img
                        src={PORTADAS[p.href]}
                        alt=""
                        aria-hidden="true"
                        width={900}
                        height={1165}
                        loading="lazy"
                        className="mt-5 hidden w-full max-w-[200px] shadow-[0_10px_30px_-8px_rgba(20,54,32,0.35)] ring-1 ring-aisc-forest-deep/10 lg:block"
                      />
                    ) : null}
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-display-3 md:text-display-3-lg text-balance">{p.titulo}</h3>
                    <p className="text-meta mt-3 text-aisc-muted">
                      {p.autores.map((autor, i) => (
                        <span key={autor}>
                          {i > 0 ? ", " : ""}
                          {p.miembros.includes(autor) ? (
                            <strong className="font-semibold text-aisc-forest">{autor}</strong>
                          ) : (
                            autor
                          )}
                        </span>
                      ))}
                    </p>
                    <p className="text-body-sm mt-4 text-aisc-ink">{p.body}</p>
                    <span className="text-display-4 md:text-display-4-lg mt-6 text-aisc-forest transition-colors hover:text-aisc-coral">
                      Read the document
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      )}

      <section id="hackathons" className="bg-aisc-cream">
        <div className="mx-auto w-full max-w-[1448px] px-8 md:px-16 pb-14 md:pb-16">
          <div aria-hidden="true" className="h-px w-full flex-none bg-aisc-forest-deep" />
          <div className="grid grid-cols-1 gap-8 pt-5 pb-10 md:gap-10 md:pt-7 md:pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(400px,0.95fr)] lg:gap-10">
            <h2 className="text-display-2 md:text-display-2-lg text-balance">Hackathon projects</h2>
            <p className="text-body md:text-body-lg text-aisc-ink">
              Community teams in our Defensive Acceleration Hackathon and in the hackathons run by{" "}
              <a className={ENLACE} href="https://apartresearch.com" target="_blank" rel="noopener noreferrer">
                Apart Research
              </a>
              , each with a published report and an evaluation by external judges.
            </p>
          </div>

          <DefaccEnInvestigacion idioma="en" className="mb-12 md:mb-14" />

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <div>
              <Link
                className="text-meta text-aisc-muted transition-colors hover:text-aisc-forest"
                href={EVENTOS.sprint.inicio.en}
              >
                AI Incident Response Sprint · September 2026
              </Link>
              <div className="mt-4">
                <Link className={CTA_LINK} href={`${EVENTOS.sprint.inicio.en}#proyectos`}>
                  See the {EVENTOS.sprint.filas.length} sprint projects
                </Link>
              </div>
            </div>
            <div>
              <Link
                className="text-meta text-aisc-muted transition-colors hover:text-aisc-forest"
                href={EVENTOS.gs.inicio.en}
              >
                Global South AI Safety Hackathon · June 2026
              </Link>
              <div className="mt-4">
                <Link className={CTA_LINK} href={`${EVENTOS.gs.inicio.en}#proyectos`}>
                  See the {EVENTOS.gs.filas.length} hackathon projects
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaPanel title="Take part in the next hackathon" body="We open the Bogotá hub for every Apart Research hackathon and announce it first in the WhatsApp group.">
        <a
          className={CTA_LINK_PRIMARY}
          href="https://chat.whatsapp.com/KhjJqDNVviK3aX5S4q79EF"
          target="_blank"
          rel="noopener noreferrer"
        >
          Join the WhatsApp group
        </a>
        <Link className={CTA_LINK} href="/en/join">
          See how to join
        </Link>
      </CtaPanel>
      <SiteFooter idioma="en" />
    </main>
  );
}
