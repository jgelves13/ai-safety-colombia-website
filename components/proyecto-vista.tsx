import Link from "next/link";
import BodyMain from "@/components/body-main";
import { Cita, Comentario, Compartir, Puesto, Tarjeta, type TarjetaProyecto } from "@/components/defacc-proyectos-cliente";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { HERO_SECTION, PAGE_SHELL } from "@/components/ui";
import type { Idioma } from "@/lib/idiomas";

/* La página de un proyecto de hackatón, igual para todos los eventos y los
   tres idiomas: migas, etiquetas, título, autores y aviso; el resumen con el
   informe y el código a la derecha; los comentarios del jurado, la cita y,
   al pie, más proyectos del mismo evento. */

const ETIQUETA =
  "inline-flex items-center rounded-full border border-aisc-line px-2.5 py-1 text-[0.75rem] leading-none font-medium tracking-[0.04em] text-aisc-muted uppercase";
const H2 = "text-[1rem] font-semibold text-aisc-ink";
const PARRAFO = "text-[1.0625rem] leading-[1.65] text-aisc-ink md:text-[1.125rem]";

const TEXTOS = {
  es: {
    migas: "Migas de pan",
    proyectos: "Proyectos",
    tipo: "Proyecto de hackatón",
    aviso: (ev: string) =>
      `Presentado al ${ev}. Es un trabajo temprano de sus participantes y no una publicación de AI Safety Colombia.`,
    abrirPdf: "Abrir el informe en PDF",
    informe: "Leer el informe →",
    codigo: "Código ↗",
    resumen: "Resumen",
    comentarios: "Comentarios del jurado",
    notaAleatoria: "Escritos por el jurado durante la evaluación. Se publican sin nombre, sin nota y en orden aleatorio.",
    nota: "Escritos por el jurado durante la evaluación. Se publican sin nombre y sin nota.",
    sinComentarios: "El jurado no dejó comentarios escritos sobre este proyecto.",
    citar: "Citar este proyecto",
    mas: (ev: string) => `Más del ${ev}`,
    todos: "Ver todos los proyectos →",
  },
  en: {
    migas: "Breadcrumb",
    proyectos: "Projects",
    tipo: "Hackathon project",
    aviso: (ev: string) =>
      `Submitted to the ${ev}. It is early work by its participants, not a publication of AI Safety Colombia.`,
    abrirPdf: "Open the report as a PDF",
    informe: "Read the report →",
    codigo: "Code ↗",
    resumen: "Abstract",
    comentarios: "Judges' comments",
    notaAleatoria: "Written by the judges during the evaluation. Published without names, without scores and in random order.",
    nota: "Written by the judges during the evaluation. Published without names and without scores.",
    sinComentarios: "The judges left no written comments on this project.",
    citar: "Cite this project",
    mas: (ev: string) => `More from the ${ev}`,
    todos: "See all projects →",
  },
  pt: {
    migas: "Navegação estrutural",
    proyectos: "Projetos",
    tipo: "Projeto de hackathon",
    aviso: (ev: string) =>
      `Apresentado ao ${ev}. É um trabalho inicial de seus participantes e não uma publicação da AI Safety Colombia.`,
    abrirPdf: "Abrir o relatório em PDF",
    informe: "Ler o relatório →",
    codigo: "Código ↗",
    resumen: "Resumo",
    comentarios: "Comentários do júri",
    notaAleatoria: "Escritos pelo júri durante a avaliação. Publicados sem nome, sem nota e em ordem aleatória.",
    nota: "Escritos pelo júri durante a avaliação. Publicados sem nome e sem nota.",
    sinComentarios: "O júri não deixou comentários escritos sobre este projeto.",
    citar: "Citar este projeto",
    mas: (ev: string) => `Mais do ${ev}`,
    todos: "Ver todos os projetos →",
  },
} satisfies Record<Idioma, unknown>;

export type DatosVista = {
  lang: Idioma;
  /** La ruta del evento en el menú, para marcarla como activa. */
  activo: string;
  /** Nombre corto para las migas y nombre completo para el aviso. */
  corto: string;
  nombre: string;
  /** Página del evento en este idioma; la lista vive en su #proyectos. */
  inicio: string;
  rutaProyectos: string;
  aleatorio?: boolean;
  proyecto: {
    slug: string;
    titulo: string;
    autores: string;
    resumen: string;
    comentarios: string[];
    puesto: string | null;
    etiquetas: string[];
    portada?: string;
    informe?: string | null;
    codigo?: string | null;
    bibtex: string;
    url: string;
  };
  otros: TarjetaProyecto[];
};

export default function ProyectoVista({ d }: { d: DatosVista }) {
  const t = TEXTOS[d.lang];
  const p = d.proyecto;
  const parrafos = p.resumen.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
  const lista = `${d.inicio}#proyectos`;

  return (
    <main className={PAGE_SHELL}>
      <section className={HERO_SECTION}>
        <SiteHeader active={d.activo} />
        <div className="h-[84px] md:h-[92px]" />
      </section>

      <article className="bg-white pb-20 md:pb-24">
        <BodyMain className="pt-10 md:pt-14">
          <nav aria-label={t.migas} className="text-[0.875rem] text-aisc-muted">
            <Link href={d.inicio} className="hover:text-aisc-forest-deep hover:underline">
              {d.corto}
            </Link>
            <span className="mx-2 text-aisc-line" aria-hidden="true">/</span>
            <Link href={lista} className="hover:text-aisc-forest-deep hover:underline">
              {t.proyectos}
            </Link>
          </nav>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            {p.puesto ? <Puesto texto={p.puesto} /> : null}
            <span className={ETIQUETA}>{t.tipo}</span>
            {p.etiquetas.map((e) => (
              <span key={e} className={ETIQUETA}>
                {e}
              </span>
            ))}
          </div>

          <h1 className="font-display mt-5 max-w-[960px] text-[2.25rem] leading-[1.08] font-medium tracking-[-0.035em] text-balance text-aisc-forest-deep md:text-[3.75rem]">
            {p.titulo}
          </h1>
          <p className="mt-5 max-w-[860px] text-[1.0625rem] leading-[1.5] text-aisc-ink md:text-[1.125rem]">
            {p.autores}
          </p>
          <p className="mt-2 max-w-[768px] text-[0.875rem] leading-[1.55] text-aisc-muted">{t.aviso(d.nombre)}</p>

          <div className="mt-12 grid grid-cols-1 gap-12 border-t border-aisc-line pt-10 lg:grid-cols-[minmax(0,1fr)_256px] lg:gap-20">
            <aside className="order-first lg:order-none lg:col-start-2 lg:row-start-1">
              <div className="flex flex-col gap-3 rounded-[var(--radius)] border border-aisc-line bg-aisc-sand/40 p-5 lg:sticky lg:top-32">
                {p.portada ? (
                  p.informe ? (
                    <a href={p.informe} target="_blank" rel="noopener" aria-label={t.abrirPdf} className="group mb-2 block">
                      <img
                        src={p.portada}
                        alt=""
                        width={900}
                        height={1165}
                        className="aspect-[4/3] w-full bg-white object-cover object-top ring-1 ring-aisc-forest-deep/10 transition-transform duration-300 group-hover:-translate-y-1 lg:aspect-[4/5]"
                      />
                    </a>
                  ) : (
                    <img
                      src={p.portada}
                      alt=""
                      width={900}
                      height={1165}
                      className="mb-2 aspect-[4/3] w-full bg-white object-cover object-top ring-1 ring-aisc-forest-deep/10 lg:aspect-[4/5]"
                    />
                  )
                ) : null}
                {p.informe ? (
                  <a
                    className="inline-flex h-11 items-center justify-center rounded-[var(--radius)] bg-aisc-forest-deep px-5 text-[0.9375rem] font-medium text-white transition-colors hover:bg-aisc-forest"
                    href={p.informe}
                    target="_blank"
                    rel="noopener"
                  >
                    {t.informe}
                  </a>
                ) : null}
                {p.codigo ? (
                  <a
                    className="inline-flex h-11 items-center justify-center rounded-[var(--radius)] border border-aisc-line px-5 text-[0.9375rem] font-medium text-aisc-ink transition-colors hover:border-aisc-forest hover:text-aisc-forest-deep"
                    href={p.codigo}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                  >
                    {t.codigo}
                  </a>
                ) : null}
                {p.informe || p.codigo ? <hr className="my-2 border-aisc-line" /> : null}
                <Compartir url={p.url} titulo={p.titulo} lang={d.lang} />
              </div>
            </aside>

            <div className="max-w-[680px] lg:col-start-1 lg:row-start-1">
              <h2 className={H2}>{t.resumen}</h2>
              <div className="mt-4 flex flex-col gap-5">
                {parrafos.map((x, i) => (
                  <p key={i} className={`${PARRAFO} whitespace-pre-line`}>
                    {x}
                  </p>
                ))}
              </div>

              <hr className="my-12 border-aisc-line" />

              <h2 id="comentarios" className={H2}>
                {t.comentarios}
              </h2>
              {p.comentarios.length ? (
                <>
                  <p className="mt-2 text-[0.9375rem] leading-[1.6] text-aisc-muted">
                    {d.aleatorio ? t.notaAleatoria : t.nota}
                  </p>
                  <ol className="mt-6 flex flex-col gap-3">
                    {p.comentarios.map((c, i) => (
                      <Comentario key={i} texto={c} lang={d.lang} />
                    ))}
                  </ol>
                </>
              ) : (
                <p className="mt-2 text-[0.9375rem] leading-[1.6] text-aisc-muted">{t.sinComentarios}</p>
              )}

              <h2 id="citar" className={`${H2} mt-12`}>
                {t.citar}
              </h2>
              <div className="mt-4">
                <Cita bibtex={p.bibtex} lang={d.lang} />
              </div>
            </div>
          </div>
        </BodyMain>
      </article>

      {d.otros.length ? (
        <section className="bg-aisc-sand py-14 md:py-16">
          <BodyMain>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-[1.5rem] font-medium tracking-[-0.02em] text-aisc-forest-deep md:text-[1.75rem]">
                {t.mas(d.nombre)}
              </h2>
              <Link
                href={lista}
                className="text-[0.9375rem] font-medium text-aisc-forest hover:text-aisc-forest-deep hover:underline"
              >
                {t.todos}
              </Link>
            </div>
            <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {d.otros.map((o) => (
                <Tarjeta key={o.slug} p={o} ruta={d.rutaProyectos} />
              ))}
            </ul>
          </BodyMain>
        </section>
      ) : null}
      <SiteFooter idioma={d.lang} />
    </main>
  );
}
