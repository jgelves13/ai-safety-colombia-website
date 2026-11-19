import type React from "react";
import Link from "next/link";
import data from "@/lib/global-south-hackathon.json";
import PestanasEvento from "@/components/pestanas-evento";
import SiteHeader from "@/components/site-header";
import { FondoBinario } from "@/components/defacc-page";
import { ListaConBuscador } from "@/components/defacc-proyectos-cliente";
import { CTA_LINK, CTA_LINK_PRIMARY, CTA_LINK_VERDE } from "@/components/ui";
import { EVENTOS, tarjetasDe } from "@/lib/hackatones-pasados";
import { rutaEn } from "@/lib/idiomas";

/* La página del Global South AI Safety Hackathon, armada como la del
   Defensive Acceleration Hackathon: hero oscuro, banda de organizadores,
   tres datos, y el resto en pestañas con los mismos bloques (títulos,
   tarjetas blancas, viñetas coral, recuadros de arena). Solo Tailwind. */

type Locale = "es" | "en" | "pt";

/* Las pestañas de la página, en los tres idiomas. */
const TABS = {
  etiqueta: {
    es: "Secciones del hackathon",
    en: "Hackathon sections",
    pt: "Seções do hackathon",
  },
  proyectos: { es: "Proyectos", en: "Projects", pt: "Projetos" },
  resumen: { es: "Resumen", en: "Summary", pt: "Resumo" },
  retos: { es: "Retos", en: "Challenges", pt: "Desafios" },
  agenda: { es: "Agenda", en: "Agenda", pt: "Agenda" },
  premios: { es: "Premios", en: "Prizes", pt: "Prêmios" },
} satisfies Record<string, Record<Locale, string>>;

/* UI strings: es/en from the old site's ui.ts, pt translated from them.
   Closed-state copy replaces the old "join online" CTA strings. */
const ui = {
  es: {
    altHubTitle: "Global South",
    altHeadline: "AI Safety Hackathon",
    altMeta: "19-21 de junio · Bogotá presencial u online",
    altLead:
      "Un fin de semana para construir herramientas, evaluaciones e investigación de política sobre los riesgos de IA que más importan en la región.",
    closedNote: "Este hackathon ya terminó",
    altPanelTitle: "Destacados",
    altPanelAria: "Datos clave del hackathon",
    whatTitle: "¿Qué es?",
    whyTitle: "¿Por qué participar?",
    tracksTitle: "Retos",
    prizesTitle: "Premios",
    whoTitle: "¿Quién puede participar?",
    agendaTitle: "Agenda · 3 días",
    agendaNote:
      "Agenda aproximada. Apart confirmará los horarios exactos con las personas inscritas.",
    judgesTitle: "Jurado",
    judgeEvalLabel: "Evalúa:",
    camaraLabel: "Perfil en la Cámara",
    judgesTba:
      "Jurado por confirmar. Anunciaremos a los jueces antes del evento.",
    sourceLabel: "Más sobre el impacto de Apart Research",
    deliverableLabel: "Entregable",
    speakersTitle: "Ponentes",
    attInperson: "Presencial",
    attRemote: "Remoto",
    attTbc: "Por confirmar",
    faqHeading: "Preguntas frecuentes",
    partnersTitle: "En colaboración con",
    apartDescriptor:
      "Red internacional de investigación en seguridad de IA. Organizadores del Global South AIS Hackathon.",
    supportEyebrow: "Con el apoyo de",
  },
  en: {
    altHubTitle: "Global South",
    altHeadline: "AI Safety Hackathon",
    altMeta: "June 19-21 · Bogotá in person or online",
    altLead:
      "A weekend building tools, evaluations, and policy research on the AI risks that matter most in the region.",
    closedNote: "This hackathon has ended",
    altPanelTitle: "Highlights",
    altPanelAria: "Hackathon key facts",
    whatTitle: "What it is",
    whyTitle: "Why take part",
    tracksTitle: "Challenges",
    prizesTitle: "Prizes",
    whoTitle: "Who can take part",
    agendaTitle: "Agenda · 3 days",
    agendaNote:
      "Approximate agenda. Apart will confirm exact times with registered participants.",
    judgesTitle: "Judges",
    judgeEvalLabel: "Evaluates:",
    camaraLabel: "Cámara profile",
    judgesTba:
      "Judges to be announced. We will confirm the panel before the event.",
    sourceLabel: "More on Apart Research's impact",
    deliverableLabel: "Deliverable",
    speakersTitle: "Speakers",
    attInperson: "In person",
    attRemote: "Remote",
    attTbc: "To be confirmed",
    faqHeading: "Frequently asked questions",
    partnersTitle: "In collaboration with",
    apartDescriptor:
      "International AI safety research network. Organizers of the Global South AIS Hackathon.",
    supportEyebrow: "With support from",
  },
  pt: {
    altHubTitle: "Global South",
    altHeadline: "AI Safety Hackathon",
    altMeta: "19-21 de junho · Bogotá presencial ou online",
    altLead:
      "Um fim de semana construindo ferramentas, avaliações e pesquisa de políticas sobre os riscos de IA que mais importam na região.",
    closedNote: "Este hackathon já terminou",
    altPanelTitle: "Destaques",
    altPanelAria: "Dados principais do hackathon",
    whatTitle: "O que é?",
    whyTitle: "Por que participar?",
    tracksTitle: "Desafios",
    prizesTitle: "Prêmios",
    whoTitle: "Quem pode participar?",
    agendaTitle: "Agenda · 3 dias",
    agendaNote:
      "Agenda aproximada. A Apart confirmará os horários exatos com as pessoas inscritas.",
    judgesTitle: "Júri",
    judgeEvalLabel: "Avalia:",
    camaraLabel: "Perfil na Cámara",
    judgesTba: "Júri a confirmar. Anunciaremos os jurados antes do evento.",
    sourceLabel: "Mais sobre o impacto da Apart Research",
    deliverableLabel: "Entregável",
    speakersTitle: "Palestrantes",
    attInperson: "Presencial",
    attRemote: "Remoto",
    attTbc: "A confirmar",
    faqHeading: "Perguntas frequentes",
    partnersTitle: "Em colaboração com",
    apartDescriptor:
      "Rede internacional de pesquisa em segurança de IA. Organizadores do Global South AIS Hackathon.",
    supportEyebrow: "Com o apoio de",
  },
} satisfies Record<Locale, Record<string, string>>;

type Person = {
  name: string;
  affiliationEs?: string;
  affiliationEn?: string;
  attendance?: "inperson" | "remote" | "tbc";
  evalTopicEs?: string;
  evalTopicEn?: string;
  bioEs?: string;
  bioEn?: string;
  linkedin?: string;
  openreview?: string;
  camara?: string;
  photo?: string;
};


type ScheduleEvent = {
  time: string;
  timeEn: string;
  title: string;
  titleEn: string;
  note?: string;
  noteEn?: string;
};
type ScheduleDay = {
  day: string;
  dayEn: string;
  accent?: string;
  events: ScheduleEvent[];
};

type DetailCard = {
  labelEs: string;
  labelEn: string;
  titleEs: string;
  titleEn: string;
  bodyEs: string;
  bodyEn: string;
  links?: Array<{ labelEs: string; labelEn: string; href: string }>;
};

type Faq = { q: string; a: string };

/* Botones y textos nuevos de la lista de proyectos. */
const PROYECTOS = {
  ver: {
    es: (n: number) => `Ver los ${n} proyectos`,
    en: (n: number) => `See the ${n} projects`,
    pt: (n: number) => `Ver os ${n} projetos`,
  },
  apart: {
    es: "Ver todos los proyectos en Apart",
    en: "See all projects on Apart",
    pt: "Ver todos os projetos na Apart",
  },
  nota: {
    es: "Aquí están los proyectos de nuestra comunidad. La lista completa del hackathon, con los equipos de todo el Sur Global, está en Apart Research.",
    en: "These are our community's projects. The full list for the hackathon, with teams from across the Global South, lives on Apart Research.",
    pt: "Aqui estão os projetos da nossa comunidade. A lista completa do hackathon, com equipes de todo o Sul Global, está na Apart Research.",
  },
  organizan: { es: "Organizan", en: "Organized by", pt: "Organizam" },
} as const;

/* Piezas de estilo que se repiten, las mismas del def/acc. */
const H2 = "text-display-2 md:text-display-2-lg text-aisc-ink";
const H3 = "text-display-4 font-semibold text-aisc-forest";
const CUERPO = "text-body md:text-body-lg text-aisc-ink/85";
const KICKER = "text-kicker font-bold text-aisc-coral";
const TARJETA = "rounded-xl border border-aisc-line bg-white p-4 shadow-2xs";
const RECUADRO =
  "rounded-2xl border border-aisc-forest/20 bg-aisc-sand/60 p-6 md:p-8";
const SUBSECCION = "border-t border-aisc-line pt-8";
const PILDORA =
  "text-meta inline-flex items-center gap-1.5 rounded-full border border-aisc-forest/30 bg-aisc-sand/30 px-3 py-1 font-medium text-aisc-forest transition-colors hover:border-aisc-forest hover:bg-aisc-forest hover:text-aisc-sand";
/* Los textos del JSON traen enlaces, negritas y párrafos en HTML. */
const PROSA =
  "[&_a]:font-medium [&_a]:text-aisc-forest [&_a:hover]:text-aisc-coral [&_strong]:font-semibold [&_strong]:text-aisc-ink [&_p+p]:mt-4";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

const html = (s: string | undefined) => ({ __html: s ?? "" });

// Tres datos del hackathon, con el mismo formato que las tarjetas de def/acc.
const DATOS_CLAVE: Record<Locale, { valor: string; nota: string }[]> = {
  es: [
    {
      valor: "2 charlas",
      nota: "Juan Cerón (OpenAI) y Alejandro Toro (Congreso de Colombia)",
    },
    {
      valor: "Jurado experto",
      nota: "OpenAI, Google, UC Berkeley, PNUD, BID Lab y más",
    },
    {
      valor: "USD 3.000",
      nota: "En premios para los tres mejores equipos de LATAM",
    },
  ],
  en: [
    {
      valor: "2 talks",
      nota: "Juan Cerón (OpenAI) and Alejandro Toro (Congress of Colombia)",
    },
    {
      valor: "Expert judges",
      nota: "OpenAI, Google, UC Berkeley, UNDP, IDB Lab and more",
    },
    { valor: "US$3,000", nota: "In prizes for the top three LATAM teams" },
  ],
  pt: [
    {
      valor: "2 palestras",
      nota: "Juan Cerón (OpenAI) e Alejandro Toro (Congresso da Colômbia)",
    },
    {
      valor: "Júri especialista",
      nota: "OpenAI, Google, UC Berkeley, PNUD, BID Lab e mais",
    },
    {
      valor: "US$ 3.000",
      nota: "Em prêmios para as três melhores equipes da América Latina",
    },
  ],
};

function Vineta({
  children,
  html: h,
}: {
  children?: React.ReactNode;
  html?: string;
}) {
  return (
    <li className="flex items-start gap-3">
      <span
        className="mt-1.5 size-2 shrink-0 rounded-full bg-aisc-coral"
        aria-hidden="true"
      />
      {h !== undefined ? (
        <span
          className={`text-body-sm text-aisc-ink/90 ${PROSA}`}
          dangerouslySetInnerHTML={html(h)}
        />
      ) : (
        <span className="text-body-sm text-aisc-ink/90">{children}</span>
      )}
    </li>
  );
}

function CuerpoPestana({
  children,
  ancho = "max-w-[860px] px-6 md:px-8",
}: {
  children: React.ReactNode;
  ancho?: string;
}) {
  return (
    <section className="bg-aisc-cream">
      <div className={`mx-auto w-full ${ancho} py-12 md:py-16`}>{children}</div>
    </section>
  );
}


const GLOBO_CSS = `.gs-globo .hk-globe-rot{animation:hk-globe-rotate 26s linear infinite}
.gs-globo .hk-orbit{transform-box:fill-box;transform-origin:center;animation:hk-spin 18s linear infinite}
.gs-globo .hk-node.is-coral,.gs-globo .hk-hub-core{fill:#E5604D}
.gs-globo .hk-node.is-blue{fill:#4A8466}
.gs-globo .hk-arcs path{stroke:#1F4D32;stroke-dasharray:4 6;opacity:.55;animation:hk-flow 2.4s linear infinite}
.gs-globo .hk-arcs path:last-child{animation-delay:1.2s}
.gs-globo .hk-hub-halo{fill:#E5604D;transform-box:fill-box;transform-origin:center;animation:hk-hub-pulse 2.2s ease-out infinite}
@keyframes hk-globe-rotate{from{transform:translateX(0)}to{transform:translateX(-240px)}}
@keyframes hk-spin{to{transform:rotate(360deg)}}
@keyframes hk-flow{to{stroke-dashoffset:-20}}
@keyframes hk-hub-pulse{0%{opacity:.55;transform:scale(1)}70%,100%{opacity:0;transform:scale(2.4)}}
@media (prefers-reduced-motion:reduce){.gs-globo .hk-globe-rot,.gs-globo .hk-orbit,.gs-globo .hk-arcs path,.gs-globo .hk-hub-halo{animation:none}}`;

export function GlobalSouthHackathon({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const s = ui[locale];
  // Long JSON content exists only in es/en; pt falls back to en.
  const pick = <T,>(esValue: T, enValue: T): T => (es ? esValue : enValue);

  const facts = pick(data.panelFactsEs, data.panelFactsEn) as string[];
  const cards = data.detailCards as DetailCard[];
  const whatBody = pick(data.whatIsEs, data.whatIsEn);
  const submission = pick(data.submissionEs, data.submissionEn);
  const judges = data.judges as Person[];
  const speakers = data.speakers as Person[];
  const schedule = data.schedule as ScheduleDay[];
  const faqs = pick(data.faqs.es, data.faqs.en) as Faq[];
  const totalProyectos = EVENTOS.gs.filas.length;
  const apartProyectos = `${EVENTOS.gs.apart}#entries`;

  const attLabel = (a?: Person["attendance"]) =>
    a === "inperson"
      ? s.attInperson
      : a === "remote"
        ? s.attRemote
        : a === "tbc"
          ? s.attTbc
          : "";

  const personAlt = (p: Person) =>
    `${p.name} — ${es ? p.affiliationEs || p.affiliationEn || "" : p.affiliationEn || p.affiliationEs || ""}`.replace(
      /<[^>]*>/g,
      "",
    );

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
  const faqJson = JSON.stringify(faqJsonLd).replace(/</g, "\\u003c");

  const enlacePersona =
    "text-meta inline-flex items-center gap-1.5 rounded-full border border-aisc-forest/40 px-3 py-1 font-medium text-aisc-forest transition-colors hover:bg-aisc-forest/10";

  const enlacePrincipal = (p: Person) => p.linkedin || p.openreview || p.camara;

  const personLinks = (p: Person) =>
    (p.linkedin && p.openreview) || ((p.linkedin || p.openreview) && p.camara) ? (
      <div className="mt-auto flex flex-wrap gap-2 pt-1">
        {p.linkedin && p.openreview && (
          <a
            className={enlacePersona}
            href={p.openreview}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`OpenReview — ${p.name}`}
          >
            OpenReview
          </a>
        )}
        {p.camara && enlacePrincipal(p) !== p.camara && (
          <a
            className={enlacePersona}
            href={p.camara}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${s.camaraLabel} — ${p.name}`}
          >
            {s.camaraLabel}
          </a>
        )}
      </div>
    ) : null;

  const avatar = (p: Person) => (
    <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-aisc-sand">
      {p.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="h-full w-full object-cover object-center"
          src={`/globalsouth/people/${p.photo}`}
          alt={personAlt(p)}
          width={104}
          height={104}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <span
          className="text-display-4 font-bold text-aisc-forest"
          aria-hidden="true"
        >
          {initials(p.name)}
        </span>
      )}
    </div>
  );

  const tarjetaPersona = (p: Person, juez: boolean) => {
    const aff = pick(p.affiliationEs, p.affiliationEn);
    const bio = pick(p.bioEs, p.bioEn);
    const evalTopic = juez ? pick(p.evalTopicEs, p.evalTopicEn) : undefined;
    return (
      <li
        key={p.name}
        className="flex flex-col gap-3.5 rounded-[var(--radius)] border border-aisc-line bg-white p-5 shadow-sm"
      >
        <div className="flex items-start gap-4">
          {avatar(p)}
          <div className="min-w-0">
            {p.attendance && (
              <span className={`${KICKER} block`}>
                {attLabel(p.attendance)}
              </span>
            )}
            <h3 className="text-display-4 mt-0.5 font-semibold text-aisc-forest">
              {enlacePrincipal(p) ? (
                <a
                  className="transition-colors hover:text-aisc-coral"
                  href={enlacePrincipal(p)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {p.name}
                </a>
              ) : (
                p.name
              )}
            </h3>
            {aff && (
              <p
                className={`text-meta mt-0.5 font-medium text-aisc-muted ${PROSA}`}
                dangerouslySetInnerHTML={html(aff)}
              />
            )}
          </div>
        </div>
        {evalTopic && (
          <p className="text-body-sm text-aisc-ink/85">
            <span className="font-semibold text-aisc-ink">
              {s.judgeEvalLabel}
            </span>{" "}
            {evalTopic}
          </p>
        )}
        {bio && (
          <div
            className={`text-body-sm leading-relaxed text-aisc-ink/85 ${PROSA}`}
            dangerouslySetInnerHTML={html(bio)}
          />
        )}
        {personLinks(p)}
      </li>
    );
  };

  return (
    <>
      {/* ------------------------------------------------------------ HERO */}
      <section className="relative overflow-hidden bg-aisc-forest-deep text-aisc-sand">
        <FondoBinario />
        <SiteHeader active={EVENTOS.gs.inicio[locale]} />

        <style>{GLOBO_CSS}</style>
        <div className="relative z-10 mx-auto grid w-full max-w-[1448px] items-end gap-8 px-8 pt-28 pb-12 md:grid-cols-[minmax(0,1fr)_minmax(0,360px)] md:gap-12 md:px-16 md:pt-32 md:pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
          <div className="flex max-w-[860px] flex-col items-start text-left">
            <h1 className="text-display-1 md:text-display-1-lg text-aisc-sand">
              <span className="block">{s.altHubTitle}</span>
              {s.altHeadline}
            </h1>
            <p className="text-meta-lg mt-6 font-semibold tracking-wide text-aisc-coral uppercase">
              {s.altMeta}
            </p>
            <p className="mt-6 max-w-[720px] text-body md:text-body-lg text-aisc-sand/90">
              {s.altLead}
            </p>
            <p className="text-meta mt-6 w-fit rounded-full border border-aisc-sand/30 px-4 py-1.5 font-medium text-aisc-sand/85">
              {s.closedNote}
            </p>

            <div className="mt-8 flex w-full max-w-[360px] flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center [&>*]:justify-center">
              <Link className={CTA_LINK_PRIMARY} href="#proyectos">
                {PROYECTOS.ver[locale](totalProyectos)}
              </Link>
              <a
                className={CTA_LINK}
                href={apartProyectos}
                target="_blank"
                rel="noopener noreferrer"
              >
                {PROYECTOS.apart[locale]}
              </a>
            </div>
          </div>

          <div
            className="gs-globo mx-auto hidden w-full max-w-[360px] self-center md:block lg:max-w-[420px]"
            aria-hidden="true"
          >
              <svg viewBox="0 0 240 240" className="block h-auto w-full overflow-visible" role="presentation" focusable="false">
              <defs>
              <radialGradient id="hkOcean" cx="40%" cy="34%" r="80%">
              <stop offset="0%" stopColor="#F4FBF7" />
              <stop offset="58%" stopColor="#E6F5EC" />
              <stop offset="100%" stopColor="#D2EBDD" />
              </radialGradient>
              <radialGradient id="hkShade" cx="36%" cy="30%" r="78%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
              <stop offset="54%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="100%" stopColor="#0A3D24" stopOpacity="0.20" />
              </radialGradient>
              <clipPath id="hkGlobeClip">
              <circle cx="120" cy="120" r="90" />
              </clipPath>
              <pattern id="hkDots" width="6.6" height="6.6" patternUnits="userSpaceOnUse">
              <circle cx="2.1" cy="2.1" r="1.45" fill="#1F4D32" />
              </pattern>
              {/* Equirectangular world map (one 240-wide tile = full globe). */}
              <g id="hkLand" fill="url(#hkDots)">
              {/* North America */}
              <path d="M22 70 C18 60 31 53 45 53 C59 51 75 56 83 64 C87 70 82 79 76 83 C84 87 86 97 80 105 C74 113 64 113 60 121 C58 127 56 133 52 133 C48 129 50 118 46 112 C40 108 34 108 30 100 C24 94 28 86 26 80 C25 76 23 73 22 70 Z" />
              {/* Greenland */}
              <path d="M98 52 C106 50 113 54 111 62 C109 69 100 71 96 66 C93 62 94 55 98 52 Z" />
              {/* South America */}
              <path d="M70 127 C79 125 89 130 91 140 C93 150 86 159 84 169 C82 179 78 191 72 195 C68 197 65 188 65 180 C65 170 60 162 62 152 C63 143 64 133 70 127 Z" />
              {/* Europe */}
              <path d="M116 66 C122 62 132 62 140 66 C146 69 144 76 138 78 C132 80 128 84 122 82 C117 80 112 78 112 72 C112 69 114 67 116 66 Z" />
              {/* Africa */}
              <path d="M120 86 C132 84 146 87 152 97 C156 105 152 115 150 124 C156 128 156 136 150 141 C146 151 142 163 134 171 C128 177 124 170 124 162 C124 150 116 143 116 131 C116 118 110 108 112 98 C113 92 115 88 120 86 Z" />
              {/* Asia */}
              <path d="M146 74 C150 64 162 58 178 58 C198 56 219 60 228 70 C232 78 226 87 218 89 C224 95 222 105 214 107 C206 109 198 105 192 109 C190 117 188 127 182 129 C178 131 176 122 176 114 C170 116 164 114 162 108 C156 110 150 106 148 98 C146 90 144 82 146 74 Z" />
              {/* SE Asia / Indonesia */}
              <ellipse cx="192" cy="120" rx="4" ry="2.4" />
              <ellipse cx="202" cy="127" rx="5" ry="2.6" />
              <ellipse cx="210" cy="121" rx="3" ry="2" />
              {/* Australia */}
              <path d="M203 143 C211 141 221 143 225 151 C227 159 220 167 212 169 C204 171 198 164 198 156 C198 150 199 146 203 143 Z" />
              </g>
              </defs>
              <circle cx="120" cy="120" r="90" fill="url(#hkOcean)" />
              <g clipPath="url(#hkGlobeClip)">
              <g className="hk-globe-rot">
              <use href="#hkLand" />
              <use href="#hkLand" x="240" />
              </g>
              </g>
              <circle cx="120" cy="120" r="90" fill="url(#hkShade)" />
              <g className="hk-grid" stroke="rgba(33,26,18,0.10)" fill="none" strokeWidth="1">
              <circle cx="120" cy="120" r="90" stroke="rgba(33,26,18,0.18)" />
              <ellipse cx="120" cy="120" rx="45" ry="90" />
              <ellipse cx="120" cy="120" rx="90" ry="45" />
              <line x1="30" y1="120" x2="210" y2="120" />
              <line x1="120" y1="30" x2="120" y2="210" />
              </g>
              <g className="hk-arcs" strokeLinecap="round" fill="none" strokeWidth="2">
              <path d="M92 150 Q 118 92 140 168" />
              <path d="M92 150 Q 150 108 172 102" />
              </g>
              <circle className="hk-node is-coral" cx="140" cy="168" r="5" />
              <circle className="hk-node is-blue" cx="172" cy="102" r="5" />
              <circle className="hk-hub-halo" cx="92" cy="150" r="9" />
              <circle className="hk-hub-core" cx="92" cy="150" r="5.5" />
              <ellipse
              className="hk-orbit"
              cx="120"
              cy="120"
              rx="110"
              ry="46"
              fill="none"
              stroke="#E5D7BC"
              strokeWidth="1.5" strokeOpacity="0.7"
              strokeDasharray="3 9"
              strokeLinecap="round"
              />
              </svg>
          </div>
        </div>
      </section>

      {/* Organizadores y apoyo, en la banda de arena pegada al hero */}
      <section
        className="border-b border-aisc-line/60 bg-aisc-sand"
        aria-label={s.partnersTitle}
      >
        <div className="mx-auto w-full max-w-[1448px] px-6 sm:px-8 md:px-16">
          <div className="flex flex-col gap-6 py-6 md:flex-row md:items-center md:justify-between md:gap-10 md:py-8">
            <div className="flex flex-col items-start gap-2.5 sm:gap-3">
              <span className="text-kicker font-semibold tracking-wider text-aisc-muted uppercase">
                {PROYECTOS.organizan[locale]}
              </span>
              <div className="flex items-center gap-5 sm:gap-8">
                <Link
                  className="block transition-opacity hover:opacity-60"
                  href={rutaEn(locale, "/")}
                  title="AI Safety Colombia"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt="AI Safety Colombia"
                    className="h-12 w-auto object-contain sm:h-14 md:h-16"
                    decoding="async"
                    src="/aisc/logo-lockup-oscuro.png"
                  />
                </Link>
                <span
                  className="text-2xl font-light text-aisc-coral sm:text-3xl"
                  aria-hidden="true"
                >
                  ×
                </span>
                <a
                  className="block transition-opacity hover:opacity-60"
                  href="https://apartresearch.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Apart Research"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt="Apart Research"
                    className="h-8 w-auto object-contain sm:h-9 md:h-10"
                    decoding="async"
                    width={2106}
                    height={312}
                    src="/aisc/aliados/apart.png"
                  />
                </a>
              </div>
              <p className="text-meta max-w-[460px] text-aisc-muted">
                {s.apartDescriptor}
              </p>
            </div>

            <div
              className="hidden h-20 w-px bg-aisc-forest/15 md:block"
              aria-hidden="true"
            />

            <div className="flex flex-col items-start gap-2.5 border-t border-aisc-line/50 pt-5 md:border-t-0 md:pt-0">
              <span className="text-kicker font-semibold tracking-wider text-aisc-muted uppercase">
                {s.supportEyebrow}
              </span>
              <a
                className="block text-aisc-forest transition-opacity hover:opacity-60"
                href="https://www.schmidtsciences.org/"
                target="_blank"
                rel="noopener noreferrer"
                title="Schmidt Sciences"
              >
                <svg
                  className="h-12 w-auto sm:h-14 md:h-16"
                  viewBox="0 0 104 34"
                  role="img"
                  aria-label="Schmidt Sciences"
                >
                  <g fill="currentColor">
                    <circle cx="61.82" cy="4.02" r="1.99" />
                    <circle cx="57.26" cy="8.23" r="1.56" />
                    <circle cx="49.59" cy="9.16" r="2.35" />
                    <circle cx="67.56" cy="8.92" r="1.11" />
                    <circle cx="63.18" cy="12.98" r="2.42" />
                    <circle cx="54.22" cy="14.73" r="3.39" />
                    <circle cx="46.82" cy="17.28" r="2.04" />
                    <circle cx="67.89" cy="17.32" r="0.93" />
                    <circle cx="39.84" cy="18.75" r="1.21" />
                    <circle cx="62.04" cy="19.12" r="1.19" />
                  </g>
                  <text
                    x="0.5"
                    y="31"
                    fill="currentColor"
                    fontFamily="Georgia, 'Times New Roman', serif"
                    fontSize="13"
                    textLength="103"
                    lengthAdjust="spacingAndGlyphs"
                  >
                    Schmidt Sciences
                  </text>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Tres datos, en tarjetas oscuras */}
      <section
        className="bg-aisc-cream pt-9 pb-8 md:pt-10 md:pb-10"
        aria-label={s.altPanelAria}
      >
        <h2 className="sr-only">{s.altPanelTitle}</h2>
        <div className="mx-auto w-full max-w-[1448px] px-8 md:px-16">
          <dl className="grid grid-cols-1 gap-2 lg:grid-cols-3 lg:gap-3">
            {DATOS_CLAVE[locale].map((item) => (
              <div
                className="flex min-h-[122px] flex-col justify-start rounded-[8px] bg-aisc-forest-deep px-5 py-5 text-aisc-sand md:min-h-[142px] md:px-7 md:py-7"
                key={item.valor}
              >
                <dt className="text-display-4 md:text-display-4-lg break-words">
                  {item.valor}
                </dt>
                <dd className="text-body-sm mt-3 text-aisc-sand">
                  {item.nota}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <PestanasEvento
        etiqueta={TABS.etiqueta[locale]}
        fondo="cream"
        inicial="proyectos"
        tabs={[
          {
            id: "proyectos",
            label: TABS.proyectos[locale],
            contenido: (
              <CuerpoPestana ancho="max-w-[1240px] px-4 md:px-8">
                <div className="mb-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <p className="text-body-sm max-w-[620px] text-aisc-muted">
                    {PROYECTOS.nota[locale]}
                  </p>
                  <a
                    className={CTA_LINK_VERDE}
                    href={apartProyectos}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {PROYECTOS.apart[locale]}
                  </a>
                </div>
                <ListaConBuscador
                  proyectos={tarjetasDe(EVENTOS.gs, locale)}
                  ruta={EVENTOS.gs.proyectos[locale]}
                  lang={locale}
                />
              </CuerpoPestana>
            ),
          },
          {
            id: "resumen",
            label: TABS.resumen[locale],
            anclas: ["details", "faq"],
            contenido: (
              <CuerpoPestana>
                <div className="space-y-12">
                  <div className="space-y-5">
                    <h2 className={H2}>{s.whatTitle}</h2>
                    <div
                      className={`${CUERPO} ${PROSA}`}
                      dangerouslySetInnerHTML={html(whatBody)}
                    />
                  </div>

                  <ul
                    id="details"
                    className="grid scroll-mt-40 grid-cols-1 gap-3 md:grid-cols-3"
                  >
                    {cards.map((card, i) => (
                      <li key={i} className={`${TARJETA} flex flex-col gap-2`}>
                        <span className={KICKER}>
                          {pick(card.labelEs, card.labelEn)}
                        </span>
                        <h3 className={H3}>
                          {pick(card.titleEs, card.titleEn)}
                        </h3>
                        <p className="text-body-sm text-aisc-ink/85">
                          {pick(card.bodyEs, card.bodyEn)}
                        </p>
                        {card.links && (
                          <div className="mt-auto flex flex-wrap gap-2 pt-1">
                            {card.links.map((link) => (
                              <a
                                key={link.href}
                                className={PILDORA}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {pick(link.labelEs, link.labelEn)}
                              </a>
                            ))}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>

                  <div className={`${SUBSECCION} space-y-6`}>
                    <h2 className={H2}>{s.whoTitle}</h2>
                    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {data.eligibility.map((e, i) => (
                        <li
                          key={i}
                          className={`${TARJETA} flex items-start gap-3.5`}
                        >
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-aisc-forest text-sm font-bold text-aisc-cream">
                            {i + 1}
                          </span>
                          <span className="text-body-sm pt-0.5 text-aisc-ink/90">
                            {pick(e.es, e.en)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={`${SUBSECCION} space-y-6`}>
                    <h2 className={H2}>{s.whyTitle}</h2>
                    <p className={CUERPO}>
                      {pick(data.whyIntroEs, data.whyIntroEn)}
                    </p>
                    <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
                      {data.whyCases.map((c, i) => (
                        <li key={i} className={`${TARJETA} space-y-2 p-5`}>
                          <h3 className={H3}>{pick(c.areaEs, c.areaEn)}</h3>
                          <div
                            className={`text-body-sm leading-relaxed text-aisc-ink/85 ${PROSA}`}
                            dangerouslySetInnerHTML={html(
                              pick(c.bodyEs, c.bodyEn),
                            )}
                          />
                        </li>
                      ))}
                    </ul>
                    <p className={CUERPO}>
                      {pick(data.whyCloseEs, data.whyCloseEn)}
                    </p>
                  </div>
                  <div
                    id="faq"
                    className={`${SUBSECCION} scroll-mt-40 space-y-6`}
                  >
                    <h2 className={H2}>{s.faqHeading}</h2>
                    <div className="space-y-3">
                      {faqs.map((f, i) => (
                        <details
                          key={i}
                          open={i === 0}
                          className="group rounded-2xl border border-aisc-line bg-white p-5"
                        >
                          <summary className="text-display-4 flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-aisc-ink [&::-webkit-details-marker]:hidden">
                            <span>{f.q}</span>
                            <span
                              className="text-xl font-bold text-aisc-coral transition-transform group-open:rotate-45"
                              aria-hidden="true"
                            >
                              +
                            </span>
                          </summary>
                          <p className="text-body-sm mt-3 border-t border-aisc-line/60 pt-3 leading-relaxed text-aisc-ink/80">
                            {f.a}
                          </p>
                        </details>
                      ))}
                    </div>
                  </div>
                </div>
              </CuerpoPestana>
            ),
          },
          {
            id: "retos",
            label: TABS.retos[locale],
            anclas: ["retos"],
            contenido: (
              <CuerpoPestana>
                <div className="space-y-8">
                  <h2 id="retos" className={`${H2} scroll-mt-40`}>
                    {s.tracksTitle}
                  </h2>
                  {data.tracks.map((track, i) => (
                    <article
                      key={i}
                      className="scroll-mt-40 rounded-2xl border border-aisc-line bg-white p-6 shadow-xs md:p-8"
                    >
                      <span className="text-display-3 font-mono font-bold text-aisc-coral">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-display-3 mt-2 text-aisc-ink">
                        {pick(track.titleEs, track.titleEn)}
                      </h3>
                      <p className="text-body mt-3 text-aisc-ink/85">
                        {pick(track.descEs, track.descEn)}
                      </p>
                      <ul className="mt-5 space-y-2.5">
                        {track.subareas.map((sub, si) => (
                          <Vineta key={si}>{pick(sub.es, sub.en)}</Vineta>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </CuerpoPestana>
            ),
          },
          {
            id: "agenda",
            label: TABS.agenda[locale],
            contenido: (
              <CuerpoPestana>
                <div className="space-y-10">
                  <div className="space-y-3">
                    <h2 className={H2}>{s.agendaTitle}</h2>
                    <p className="text-body-sm text-aisc-muted">
                      {s.agendaNote}
                    </p>
                  </div>
                  {schedule.map((day, i) => (
                    <div key={i} className="space-y-3">
                      <h3 className="flex items-center gap-3">
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-aisc-forest text-sm font-bold text-aisc-cream">
                          {i + 1}
                        </span>
                        <span className="text-display-4 font-semibold text-aisc-forest">
                          {pick(day.day, day.dayEn)}
                        </span>
                      </h3>
                      <ul className="space-y-2">
                        {day.events.map((ev, ei) => {
                          const note = pick(ev.note, ev.noteEn);
                          return (
                            <li
                              key={ei}
                              className="flex flex-col gap-4 rounded-xl border border-aisc-line bg-white p-4 sm:flex-row sm:items-start"
                            >
                              <span className="text-display-4 shrink-0 font-mono font-bold text-aisc-forest sm:w-28">
                                {pick(ev.time, ev.timeEn)}
                              </span>
                              <div>
                                <p className="text-display-4 font-semibold text-aisc-ink">
                                  {pick(ev.title, ev.titleEn)}
                                </p>
                                {note && (
                                  <p className="text-body-sm mt-1 text-aisc-muted">
                                    {note}
                                  </p>
                                )}
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                  <div className={RECUADRO}>
                    <span className={KICKER}>{s.deliverableLabel}</span>
                    <p className={`${CUERPO} mt-2`}>{submission}</p>
                  </div>
                  <div className={`${SUBSECCION} space-y-8`}>
                    <h2 className={H2}>{s.speakersTitle}</h2>
                    <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                      {speakers.map((sp) => tarjetaPersona(sp, false))}
                    </ul>
                  </div>
                </div>
              </CuerpoPestana>
            ),
          },
          {
            id: "premios",
            label: TABS.premios[locale],
            contenido: (
              <CuerpoPestana>
                <div className="space-y-10">
                  <h2 className={H2}>{s.prizesTitle}</h2>
                  <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    <li>
                      <article className="flex min-h-[148px] w-full flex-col justify-between gap-4 rounded-[8px] bg-aisc-forest p-5 text-aisc-sand md:min-h-[164px] md:p-6">
                        <span className="text-meta font-semibold tracking-widest uppercase">
                          {pick(
                            data.prizesDetail.headlineEs,
                            data.prizesDetail.headlineEn,
                          )}
                        </span>
                        <span className="font-[family-name:var(--font-display)] text-[1.85rem] leading-none font-extrabold tracking-tight tabular-nums lg:text-[2.1rem]">
                          {pick(
                            data.prizesDetail.amountEs,
                            data.prizesDetail.amountEn,
                          )}
                        </span>
                      </article>
                    </li>
                    <li>
                      <article className="flex min-h-[148px] w-full flex-col justify-between gap-4 rounded-[8px] border border-aisc-forest/55 bg-aisc-cream p-5 text-aisc-ink md:min-h-[164px] md:p-6">
                        <p className="text-body text-aisc-ink/90">
                          {pick(
                            data.prizesDetail.totalEs,
                            data.prizesDetail.totalEn,
                          )}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {data.prizesDetail.perks.map((perk, i) => (
                            <span
                              key={i}
                              className="text-meta rounded-full border border-aisc-forest/30 bg-aisc-sand/30 px-3 py-1 font-medium text-aisc-forest"
                            >
                              {pick(perk.es, perk.en)}
                            </span>
                          ))}
                        </div>
                      </article>
                    </li>
                  </ul>

                  <div className={`${RECUADRO} space-y-4`}>
                    {facts[3] && (
                      <h3 className="text-display-4 font-semibold text-aisc-forest">
                        {facts[3]}
                      </h3>
                    )}
                    <div
                      className={`text-body-sm leading-relaxed text-aisc-ink/85 ${PROSA}`}
                      dangerouslySetInnerHTML={html(
                        pick(
                          data.prizesDetail.fellowsEs,
                          data.prizesDetail.fellowsEn,
                        ),
                      )}
                    />
                  </div>

                  <div className={`${SUBSECCION} space-y-5`}>
                    <h3 className="text-display-3 text-aisc-ink">
                      {pick(
                        data.prizesDetail.successTitleEs,
                        data.prizesDetail.successTitleEn,
                      )}
                    </h3>
                    <ul className="space-y-3">
                      {data.prizesDetail.successExamples.map((ex, i) => (
                        <Vineta key={i} html={pick(ex.es, ex.en)} />
                      ))}
                    </ul>
                    <a
                      className={PILDORA}
                      href="https://apartresearch.com/impact"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {s.sourceLabel} ↗
                    </a>
                  </div>
                  <div className={`${SUBSECCION} space-y-8`}>
                    <h2 className={H2}>{s.judgesTitle}</h2>
                    {judges.length > 0 ? (
                      <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                        {judges.map((j) => tarjetaPersona(j, true))}
                      </ul>
                    ) : (
                      <p className="text-body-sm text-aisc-muted">
                        {s.judgesTba}
                      </p>
                    )}
                  </div>
                </div>
              </CuerpoPestana>
            ),
          },
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqJson }}
      />
    </>
  );
}
