import type { TarjetaProyecto } from "@/components/defacc-proyectos-cliente";
import type { Idioma } from "@/lib/idiomas";
import { PORTADAS } from "@/lib/portadas";
import gs from "./global-south-proyectos.json";
import sprint from "./sprint-proyectos.json";

/* Los proyectos de la comunidad en los hackatones anteriores, sacados de Apart:
   el Sprint de respuesta a incidentes (septiembre) y el Global South (junio).
   Son datos fijos, así que las páginas se generan al compilar. El PDF y el
   código se enlazan a donde los dejaron sus autores en Apart. */

export const SITIO = "https://aisafetycolombia.org";

type Fila = {
  slug: string;
  titulo: string;
  autores: string[];
  pdf: string | null;
  codigo: string | null;
  resumen: string;
  comentarios: string[];
  apart: string;
  ciudad: string;
  premio: string | null;
  destacado: boolean;
};

export type ClaveEvento = "sprint" | "gs";

export type EventoPasado = {
  clave: ClaveEvento;
  nombre: string;
  inicio: Record<Idioma, string>;
  proyectos: Record<Idioma, string>;
  /* La página del evento en Apart, con todos los proyectos presentados. */
  apart: string;
  fecha: Record<Idioma, string>;
  mes: string;
  filas: Fila[];
};

export const EVENTOS: Record<ClaveEvento, EventoPasado> = {
  sprint: {
    clave: "sprint",
    nombre: "AI Incident Response Sprint",
    inicio: { es: "/aiincidentresponsesprint", en: "/en/aiincidentresponsesprint", pt: "/pt/aiincidentresponsesprint" },
    proyectos: { es: "/aiincidentresponsesprint/proyectos", en: "/en/aiincidentresponsesprint/projects", pt: "/pt/aiincidentresponsesprint/projetos" },
    apart: "https://apartresearch.com/sprints/ai-incident-response-sprint-2026-09-11-to-2026-09-13",
    fecha: { es: "14 sep 2026", en: "Sep 14, 2026", pt: "14 set 2026" },
    mes: "September",
    filas: sprint as Fila[],
  },
  gs: {
    clave: "gs",
    nombre: "Global South AI Safety Hackathon",
    inicio: {
      es: "/globalsouthaishackathon",
      en: "/en/globalsouthaishackathon",
      pt: "/pt/globalsouthaishackathon",
    },
    proyectos: {
      es: "/globalsouthaishackathon/proyectos",
      en: "/en/globalsouthaishackathon/projects",
      pt: "/pt/globalsouthaishackathon/projetos",
    },
    apart: "https://apartresearch.com/sprints/global-south-ais-hackathon-2026-06-19-to-2026-06-21",
    fecha: { es: "20 al 22 jun 2026", en: "Jun 20 to 22, 2026", pt: "20 a 22 jun 2026" },
    mes: "June",
    filas: gs as Fila[],
  },
};

/* Los premios vienen escritos en español; en inglés y portugués se dicen como
   ya aparecen en las páginas de cada hackathon. */
const PREMIOS: Record<string, Record<Idioma, string>> = {
  "Top 10 % de 235 proyectos": { es: "Top 10 % de 235 proyectos", en: "Top 10% of 235 submissions", pt: "Top 10% de 235 projetos" },
  "Top 25 % de 235 proyectos": { es: "Top 25 % de 235 proyectos", en: "Top 25% of 235 submissions", pt: "Top 25% de 235 projetos" },
  "Premio de Latinoamérica": { es: "Premio de Latinoamérica", en: "Latin America prize", pt: "Prêmio da América Latina" },
  "Mención de honor": { es: "Mención de honor", en: "Honourable mention", pt: "Menção honrosa" },
};

export function premioEn(premio: string | null, lang: Idioma): string | null {
  if (!premio) return null;
  const limpio = premio.replace(/\s+/g, " ");
  return PREMIOS[limpio]?.[lang] ?? premio;
}

/** Los premiados primero, en el orden en que los dejó la lista. */
export function filasOrdenadas(e: EventoPasado): Fila[] {
  return [...e.filas.filter((f) => f.destacado), ...e.filas.filter((f) => !f.destacado)];
}

export function filaDe(e: EventoPasado, slug: string): Fila | undefined {
  return e.filas.find((f) => f.slug === slug);
}

export function portadaDe(f: Fila): string | undefined {
  return PORTADAS[f.apart];
}

const Y: Record<Idioma, string> = { es: "y", en: "and", pt: "e" };

/* "A", "A y B", "A, B y C", con la conjunción del idioma. */
export function unirNombres(autores: string[], lang: Idioma, generico: string): string {
  if (!autores.length) return generico;
  if (autores.length === 1) return autores[0];
  return `${autores.slice(0, -1).join(", ")} ${Y[lang]} ${autores[autores.length - 1]}`;
}

export function tarjetaPasada(e: EventoPasado, f: Fila, lang: Idioma): TarjetaProyecto {
  return {
    slug: f.slug,
    titulo: f.titulo,
    autores: unirNombres(f.autores, lang, e.nombre),
    track: f.ciudad,
    resumen: f.resumen,
    puesto: premioEn(f.premio, lang),
    portada: portadaDe(f),
  };
}

export function tarjetasDe(e: EventoPasado, lang: Idioma): TarjetaProyecto[] {
  return filasOrdenadas(e).map((f) => tarjetaPasada(e, f, lang));
}

/** Los tres siguientes en la lista, dando la vuelta al final. */
export function siguientes<T extends { slug: string }>(todos: T[], slug: string, n = 3): T[] {
  const i = todos.findIndex((p) => p.slug === slug);
  const salida: T[] = [];
  for (let k = 1; k < todos.length && salida.length < n; k++) salida.push(todos[(i + k) % todos.length]);
  return salida;
}

function ascii(t: string): string {
  return t.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]/g, "").toLowerCase();
}

function escaparBib(t: string): string {
  return t.replace(/[{}\\]/g, "");
}

const NOTA: Record<Idioma, (evento: string) => string> = {
  es: (ev) => `Presentado al ${ev}, AI Safety Colombia`,
  en: (ev) => `Submitted to the ${ev}, AI Safety Colombia`,
  pt: (ev) => `Apresentado ao ${ev}, AI Safety Colombia`,
};

/** La entrada BibTeX de un proyecto, con la misma forma que la de DefAcc. */
export function bibtexDe(o: {
  titulo: string;
  autores: string[];
  url: string;
  evento: string;
  mes: string;
  ciudad?: string;
  lang: Idioma;
  generico: string;
}): string {
  const partes = (o.autores[0] ?? "").split(/\s+/).filter(Boolean);
  const apellido = ascii(partes.length > 2 ? partes[partes.length - 2] : (partes[partes.length - 1] ?? "")) || "aisc";
  const palabra = ascii(o.titulo.split(/\s+/).find((w) => ascii(w).length > 2) ?? o.titulo) || "proyecto";
  const autores = o.autores.length ? o.autores.map(escaparBib).join(" and ") : `{${o.generico}}`;
  const nota = `${NOTA[o.lang](o.evento)}${o.ciudad ? `, ${o.ciudad}` : ""}`;
  return [
    `@misc{${apellido}2026${palabra},`,
    `  title={{${escaparBib(o.titulo)}}},`,
    `  author={${autores}},`,
    `  year={2026},`,
    `  month={${o.mes}},`,
    `  note={${nota}},`,
    `  howpublished={\\url{${o.url}}},`,
    `  url={${o.url}}`,
    `}`,
  ].join("\n");
}
