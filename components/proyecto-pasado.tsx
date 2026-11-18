import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProyectoVista from "@/components/proyecto-vista";
import {
  EVENTOS,
  SITIO,
  bibtexDe,
  filaDe,
  portadaDe,
  premioEn,
  siguientes,
  tarjetasDe,
  unirNombres,
  type ClaveEvento,
} from "@/lib/hackatones-pasados";
import { alternativas, type Idioma } from "@/lib/idiomas";
import { openGraph } from "@/lib/metadatos";

/* Lo que comparten las seis rutas de proyecto del Sprint y del Global South:
   cada archivo de ruta solo dice de qué evento y en qué idioma es. */

export type PropsProyecto = { params: Promise<{ slug: string }> };

const NO_ENCONTRADO: Record<Idioma, string> = {
  es: "Proyecto no encontrado",
  en: "Project not found",
  pt: "Projeto não encontrado",
};

function corto(t: string, n = 158): string {
  const limpio = t.replace(/\s+/g, " ").trim();
  return limpio.length > n ? `${limpio.slice(0, n - 1).trimEnd()}…` : limpio;
}

export function parametrosDe(clave: ClaveEvento) {
  return EVENTOS[clave].filas.map((f) => ({ slug: f.slug }));
}

export async function metadatosDe(clave: ClaveEvento, lang: Idioma, { params }: PropsProyecto): Promise<Metadata> {
  const { slug } = await params;
  const e = EVENTOS[clave];
  const f = filaDe(e, slug);
  if (!f) return { title: `${NO_ENCONTRADO[lang]} | ${e.nombre}`, robots: { index: false } };
  const ruta = `${e.proyectos[lang]}/${f.slug}`;
  return {
    title: `${f.titulo} | ${e.nombre}`,
    description: corto(f.resumen),
    authors: f.autores.map((name) => ({ name })),
    alternates: { canonical: ruta, languages: alternativas(ruta) },
    openGraph: { ...openGraph(lang, ruta), type: "article" },
  };
}

export async function PaginaProyectoPasado({ clave, lang, params }: PropsProyecto & { clave: ClaveEvento; lang: Idioma }) {
  const { slug } = await params;
  const e = EVENTOS[clave];
  const f = filaDe(e, slug);
  if (!f) notFound();
  const ruta = `${e.proyectos[lang]}/${f.slug}`;
  const url = `${SITIO}${ruta}`;
  return (
    <ProyectoVista
      d={{
        lang,
        activo: e.inicio[lang],
        corto: e.nombre,
        nombre: e.nombre,
        inicio: e.inicio[lang],
        rutaProyectos: e.proyectos[lang],
        proyecto: {
          slug: f.slug,
          titulo: f.titulo,
          autores: unirNombres(f.autores, lang, e.nombre),
          resumen: f.resumen,
          comentarios: f.comentarios,
          puesto: premioEn(f.premio, lang),
          etiquetas: [e.fecha[lang], f.ciudad].filter(Boolean),
          portada: portadaDe(f),
          informe: f.pdf,
          codigo: f.codigo,
          bibtex: bibtexDe({
            titulo: f.titulo,
            autores: f.autores,
            url,
            evento: e.nombre,
            mes: e.mes,
            ciudad: f.ciudad,
            lang,
            generico: e.nombre,
          }),
          url,
        },
        otros: siguientes(tarjetasDe(e, lang), f.slug),
      }}
    />
  );
}
