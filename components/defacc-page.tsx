"use client";

import Link from "next/link";
import { League_Spartan } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import {
  CTA_LINK,
  CTA_LINK_PRIMARY,
  PAGE_SHELL,
} from "@/components/ui";
import {
  FECHA_EVENTO_ISO,
  TEXTOS_HACKATHON,
} from "@/app/defacchackathon/datos";
import type { Premio } from "@/app/defacchackathon/datos";
import { ListaConBuscador, type TarjetaProyecto } from "@/components/defacc-proyectos-cliente";
import type { Idioma } from "@/lib/idiomas";
import { rutaEn } from "@/lib/idiomas";

const leagueSpartan = League_Spartan({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: "swap",
});

export function FondoBinario() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Pattern de matriz binaria sutil con números verdes y naranjas propuesto por IEEE */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "url('/aisc/hackathon/binario-pattern.svg')",
          backgroundRepeat: "repeat",
          backgroundSize: "520px 460px",
        }}
      />
      {/* Ala binaria izquierda extraída directamente del flyer */}
      <img
        src="/aisc/hackathon/binario-izq.webp"
        alt=""
        width={220}
        height={500}
        decoding="async"
        className="absolute top-0 bottom-0 left-0 h-full w-auto object-cover opacity-55 md:opacity-75"
      />
      {/* Ala binaria derecha extraída directamente del flyer */}
      <img
        src="/aisc/hackathon/binario-der.webp"
        alt=""
        width={226}
        height={500}
        decoding="async"
        className="absolute top-0 right-0 bottom-0 h-full w-auto object-cover opacity-75 md:opacity-95"
      />
    </div>
  );
}

function VideoHeroBanner({ idioma = "es" }: { idioma?: Idioma }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const etiqueta =
    idioma === "en"
      ? (isPlaying ? "Pause video" : "Play official video")
      : idioma === "pt"
      ? (isPlaying ? "Pausar vídeo" : "Reproduzir vídeo oficial")
      : (isPlaying ? "Pausar video" : "Reproducir video oficial");

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play().catch(() => {});
    } else {
      el.pause();
    }
  };

  return (
    <div className="group relative w-full max-w-[980px] overflow-hidden rounded-2xl border border-white/20 bg-[#faf8f5] shadow-2xl transition-all">
      <video
        ref={videoRef}
        controls={isPlaying}
        muted={!isPlaying}
        playsInline
        preload="none"
        poster="/aisc/hackathon/defacc-banner-oracle.jpeg"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        aria-label={
          idioma === "en"
            ? "Defensive Acceleration Hackathon official animation"
            : idioma === "pt"
            ? "Animação oficial do Defensive Acceleration Hackathon"
            : "Animación oficial del Defensive Acceleration Hackathon"
        }
        className="block aspect-[2/1] h-auto w-full object-contain"
      >
        <source src="/aisc/hackathon/defacc-logos-juntos.mp4" type="video/mp4" />
      </video>

      {/* Botón flotante de reproducción en el centro antes de dar play */}
      {!isPlaying && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={etiqueta}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/15 transition-all duration-300 hover:bg-black/25 focus:outline-none focus-visible:ring-4 focus-visible:ring-aisc-coral cursor-pointer"
        >
          <span className="flex size-16 sm:size-20 items-center justify-center rounded-full border-2 border-white/90 bg-aisc-forest/90 text-white shadow-xl backdrop-blur-sm transition-transform duration-200 group-hover:scale-110">
            <svg
              viewBox="0 0 32 32"
              width="32"
              height="32"
              fill="currentColor"
              className="ml-1 size-7 sm:size-9"
              aria-hidden="true"
            >
              <path d="M10 5v22l18-11z" />
            </svg>
          </span>
          <span className="rounded-full bg-aisc-forest-deep/85 px-4 py-1.5 text-xs font-semibold tracking-wide text-aisc-sand shadow-md backdrop-blur-xs">
            {idioma === "en"
              ? "▶ Play official video"
              : idioma === "pt"
              ? "▶ Reproduzir vídeo oficial"
              : "▶ Ver video oficial"}
          </span>
        </button>
      )}
    </div>
  );
}

// Video oficial oculto por ahora (pedido de Jose, 5 nov 2026). Cambiar a true para mostrarlo.
const MOSTRAR_VIDEO = false;

const ENLACE =
  "text-aisc-forest underline underline-offset-[3px] font-medium transition-colors hover:text-aisc-forest-deep";

function diasHasta(iso: string) {
  const [y, m, d] = iso.split("T")[0].split("-").map(Number);
  const target = Date.UTC(y, m - 1, d);
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target - today) / 86_400_000);
}

function PremiosSoberos({ premios }: { premios: Premio[] }) {
  return (
    <div className="space-y-6">
      <ul className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {premios.map((p, i) => (
          <li className="flex" key={p.puesto}>
            <article
              className={`flex min-h-[148px] w-full flex-col justify-between rounded-[8px] p-5 md:min-h-[164px] md:p-6 ${
                i === 0
                  ? "bg-aisc-forest text-aisc-sand"
                  : "border border-aisc-forest/55 bg-aisc-cream text-aisc-ink"
              }`}
            >
              <span
                className={`text-meta font-semibold tracking-widest uppercase ${
                  i === 0 ? "text-aisc-sand/75" : "text-aisc-muted"
                }`}
              >
                {p.puesto}
              </span>
              <span className="mt-6 flex flex-col">
                <span
                  className={`text-meta ${i === 0 ? "text-aisc-sand/75" : "text-aisc-muted"}`}
                >
                  COP
                </span>
                <span
                  className={`font-[family-name:var(--font-display)] text-[1.85rem] lg:text-[2.1rem] font-extrabold leading-none tracking-tight tabular-nums whitespace-nowrap mt-1 ${
                    i === 0 ? "text-aisc-sand" : "text-aisc-forest"
                  }`}
                >
                  {p.monto}
                </span>
              </span>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Como en Apart, los proyectos presentados viven en la primera pestaña del
   evento (Entries) y no en una página aparte. Solo la versión en español los
   recibe; si no hay proyectos, la pestaña no aparece. */
export default function DefAccPage({
  idioma = "es",
  proyectos,
}: {
  idioma?: Idioma;
  proyectos?: TarjetaProyecto[];
}) {
  const d = TEXTOS_HACKATHON[idioma];
  const hayProyectos = Boolean(proyectos?.length);
  const [pestaña, setPestaña] = useState<"proyectos" | "resumen" | "tracks" | "reglas" | "cronograma">(
    hayProyectos ? "proyectos" : "resumen",
  );
  const inicioPestañas = useRef<HTMLDivElement>(null);
  const [pegada, setPegada] = useState(false);

  /* Con la barra pegada, el texto asomaba entre la pastilla flotante y las
     pestañas; al pegarse, la barra pinta también esa franja. */
  useEffect(() => {
    const el = inicioPestañas.current;
    if (!el) return;
    const medir = () => setPegada(el.getBoundingClientRect().top <= (window.innerWidth >= 768 ? 88 : 72) + 1);
    medir();
    window.addEventListener("scroll", medir, { passive: true });
    window.addEventListener("resize", medir, { passive: true });
    return () => {
      window.removeEventListener("scroll", medir);
      window.removeEventListener("resize", medir);
    };
  }, []);

  /* Cambia de pestaña y lleva al lector al comienzo del contenido: en el
     celular el cuerpo queda fuera de pantalla y el cambio no se veía. La
     barra fija del sitio mide 72px (88px desde md). */
  const abrirPestaña = (tab: typeof pestaña, siempre = false) => {
    setPestaña(tab);
    const el = inicioPestañas.current;
    if (!el) return;
    const tope = el.getBoundingClientRect().top + window.scrollY - (window.innerWidth >= 768 ? 88 : 72);
    if (siempre || window.scrollY > tope) window.scrollTo({ top: tope, behavior: "smooth" });
  };
  /* Los enlaces de vuelta desde cada proyecto llegan con #proyectos. */
  useEffect(() => {
    if (hayProyectos && window.location.hash === "#proyectos") abrirPestaña("proyectos", true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [diasFaltan, setDiasFaltan] = useState<number | null>(null);

  useEffect(() => {
    setDiasFaltan(diasHasta(FECHA_EVENTO_ISO));
  }, []);


  const datosClave =
    idioma === "en"
      ? [
          {
            valor: "November 14",
            nota: "One full Saturday, from 8:00 AM to 8:00 PM",
          },
          {
            valor: "In-person in Bogotá",
            nota: "Universidad de los Andes campus",
          },
          {
            valor: "COP 2,000,000 in prizes",
            nota: "Three winning teams selected by the judges at the close of the sprint",
          },
        ]
      : idioma === "pt"
      ? [
          {
            valor: "14 de novembro",
            nota: "Um sábado inteiro, das 8:00 às 20:00",
          },
          {
            valor: "Presencial em Bogotá",
            nota: "Campus da Universidad de los Andes",
          },
          {
            valor: "COP 2.000.000 em prêmios",
            nota: "Três equipes vencedoras escolhidas pelos jurados no encerramento do dia",
          },
        ]
      : [
          {
            valor: "14 de noviembre",
            nota: "Un sábado completo, de 8:00 a.m. a 8:00 p.m.",
          },
          {
            valor: "Presencial en Bogotá",
            nota: "Campus de la Universidad de los Andes",
          },
          {
            valor: "COP 2.000.000 en premios",
            nota: "Tres equipos ganadores escogidos por el jurado al cierre de la jornada",
          },
        ];

  return (
    <main
      className={`${PAGE_SHELL} relative`}
      style={{
        backgroundImage:
          "url('/aisc/hackathon/binario-izq.webp'), url('/aisc/hackathon/binario-der.webp'), url('/aisc/hackathon/binario-pattern.svg')",
        backgroundPosition: "left top, right top, center top",
        backgroundRepeat: "repeat-y, repeat-y, repeat",
        backgroundSize:
          "clamp(90px, 16vw, 240px) auto, clamp(90px, 16vw, 240px) auto, 520px 460px",
      }}
    >
      {/* ------------------------------------------------------------ HERO */}
      <section className="relative overflow-hidden bg-aisc-forest-deep text-aisc-sand">
        <FondoBinario />
        <SiteHeader active="/defacchackathon" />

        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 pt-28 pb-12 sm:px-8 md:pt-36 md:pb-16">
          <div className="flex flex-col items-center text-center">
            {/* Banner oficial propuesto por IEEE Computer Society Uniandes */}
            <div className="w-full max-w-[980px] overflow-hidden rounded-2xl border border-white/20 bg-[#faf8f5] shadow-2xl transition-all">
              <img
                src="/aisc/hackathon/defacc-banner-oracle.jpeg"
                alt="Defensive Acceleration Hackathon · Sábado 14 Noviembre 2026 · Uniandes · IEEE Computer Society × AI Safety Colombia"
                width={1500}
                height={750}
                decoding="async"
                className="h-auto w-full object-contain"
              />
            </div>

            {/* Subtítulo */}
            <p className="mt-8 max-w-[720px] text-body md:text-body-lg text-aisc-sand/90">
              {d.lema}
            </p>


            {/* Botones de acción principales */}
            <div className="mt-8 flex w-full max-w-[360px] flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center [&>*]:justify-center">
              {hayProyectos ? (
                <button
                  type="button"
                  onClick={() => abrirPestaña("proyectos", true)}
                  className={CTA_LINK_PRIMARY}
                >
                  {idioma === "en"
                    ? `See the ${proyectos?.length} projects`
                    : idioma === "pt"
                      ? `Ver os ${proyectos?.length} projetos`
                      : `Ver los ${proyectos?.length} proyectos`}
                </button>
              ) : (
                <Link className={CTA_LINK_PRIMARY} href={`${rutaEn(idioma, "/defacchackathon")}#proyectos`}>
                  {idioma === "en" ? "See the projects" : idioma === "pt" ? "Ver os projetos" : "Ver los proyectos"}
                </Link>
              )}
              <button
                type="button"
                onClick={() => abrirPestaña("tracks", true)}
                className={CTA_LINK}
              >
                {d.ctaVerBases}
              </button>
              {MOSTRAR_VIDEO && (
              <button
                type="button"
                onClick={() => {
                  abrirPestaña("resumen", true);
                  setTimeout(() => {
                    document.getElementById("video-hackathon")?.scrollIntoView({ behavior: "smooth" });
                  }, 120);
                }}
                className={CTA_LINK}
              >
                {idioma === "en" ? "▶ Watch video (0:30)" : idioma === "pt" ? "▶ Assistir vídeo (0:30)" : "▶ Ver video (0:30)"}
              </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Los organizadores y anfitriones, en una banda de arena pegada al hero */}
      <section className="border-b border-aisc-line/60 bg-aisc-sand">
        <div className="mx-auto w-full max-w-[1448px] px-6 sm:px-8 md:px-16">
          <div className="flex flex-col gap-6 py-6 md:flex-row md:items-center md:justify-between md:gap-10 md:py-8">
            {/* 1. ORGANIZAN: AISC e IEEE CS */}
            <div className="flex flex-col items-start gap-2.5 sm:gap-3">
              <span className="text-kicker font-semibold tracking-wider text-aisc-muted uppercase">
                {idioma === "en"
                  ? "Organized by"
                  : idioma === "pt"
                  ? "Organizam"
                  : "Organizan"}
              </span>
              <div className="flex items-center gap-5 sm:gap-8">
                <Link
                  className="block transition-opacity hover:opacity-60"
                  href={rutaEn(idioma, "/")}
                  title="AI Safety Colombia"
                >
                  <img
                    alt="AI Safety Colombia"
                    className="h-12 w-auto object-contain sm:h-14 md:h-16"
                    decoding="async"
                    src="/aisc/logo-lockup-oscuro.png"
                  />
                </Link>
                <span className="text-aisc-coral font-light text-2xl sm:text-3xl" aria-hidden="true">×</span>
                <a
                  className="block transition-opacity hover:opacity-60"
                  href="https://www.instagram.com/csuniandes/"
                  rel="noopener noreferrer"
                  target="_blank"
                  title="IEEE Computer Society Uniandes"
                >
                  <img
                    alt="IEEE Computer Society Uniandes"
                    className="h-12 w-auto max-w-[190px] object-contain sm:h-14 sm:max-w-[230px] md:h-[68px] md:max-w-[260px]"
                    decoding="async"
                    height={167}
                    src="/aisc/aliados/ieee-cs-uniandes-original.svg"
                    width={560}
                  />
                </a>
              </div>
            </div>

            {/* Separador vertical en desktop */}
            <div
              className="hidden h-20 w-px bg-aisc-forest/15 md:block"
              aria-hidden="true"
            />

            {/* 2. APOYA: Oracle Academy (plataforma + certificación; detalles por anunciar) */}
            <div className="flex flex-col items-start gap-2.5 border-t border-aisc-line/50 pt-5 md:border-t-0 md:pt-0">
              <span className="text-kicker font-semibold tracking-wider text-aisc-muted uppercase">
                {idioma === "en"
                  ? "Supported by"
                  : idioma === "pt"
                  ? "Com o apoio de"
                  : "Con el apoyo de"}
              </span>
              <a
                className="block transition-opacity hover:opacity-60"
                href="https://academy.oracle.com/"
                rel="noopener noreferrer"
                target="_blank"
                title="Oracle Academy"
              >
                <img
                  alt="Oracle Academy"
                  className="h-11 w-auto object-contain sm:h-12 md:h-14"
                  decoding="async"
                  height={72}
                  src="/aisc/aliados/oracle-academy.png"
                  width={211}
                />
              </a>
            </div>

            <div
              className="hidden h-20 w-px bg-aisc-forest/15 md:block"
              aria-hidden="true"
            />

            {/* 3. INVITA: Uniandes DISC / ISIS */}
            <div className="flex flex-col items-start gap-2 border-t border-aisc-line/50 pt-5 md:border-t-0 md:pt-0">
              <span className="text-kicker font-semibold tracking-wider text-aisc-muted uppercase">
                {idioma === "en"
                  ? "Invited by"
                  : idioma === "pt"
                  ? "Convida"
                  : "Invita"}
              </span>
              <a
                className="block transition-opacity hover:opacity-60"
                href="https://sistemas.uniandes.edu.co/"
                rel="noopener noreferrer"
                target="_blank"
                title="Universidad de los Andes — Departamento de Ingeniería de Sistemas y Computación (DISC / ISIS)"
              >
                <img
                  alt="Universidad de los Andes — Departamento de Ingeniería de Sistemas y Computación"
                  className="-mt-2 -mb-1.5 block h-auto w-full max-w-[280px] object-contain sm:-mt-2.5 sm:max-w-[320px] md:max-w-[350px]"
                  decoding="async"
                  height={725}
                  src="/aisc/aliados/uniandes-disc.png"
                  width={2170}
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Las tres cifras duras, en tarjetas oscuras debajo de la tira de logos: igual que en /aiincidentresponsesprint */}
      <section className="bg-aisc-cream pt-9 pb-8 md:pt-10 md:pb-10">
        <div className="mx-auto w-full max-w-[1448px] px-8 md:px-16">
          <dl className="grid grid-cols-1 gap-2 lg:grid-cols-3 lg:gap-3">
            {datosClave.map((item) => (
              <div
                className="flex min-h-[122px] flex-col justify-start rounded-[8px] bg-aisc-forest-deep px-5 py-5 text-aisc-sand md:min-h-[142px] md:px-7 md:py-7"
                key={item.valor}
              >
                <dt className="text-display-4 md:text-display-4-lg break-words">
                  {item.valor}
                </dt>
                <dd className="text-body-sm mt-3 text-aisc-sand">{item.nota}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ------------------------------------------------ SUBNAV PESTAÑAS ESTILO APART */}
      <div ref={inicioPestañas} id="proyectos" aria-hidden="true" />
      {/* Se pega justo debajo de la pastilla flotante del sitio (72px / 88px),
          no en top-0, donde la pastilla la tapaba. */}
      <nav
        aria-label="Secciones del evento"
        className={`sticky top-[72px] z-40 border-b border-aisc-line bg-white/95 backdrop-blur-md md:top-[88px] md:px-12 before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:h-[72px] before:bg-white md:before:h-[88px] ${pegada ? "before:block" : "before:hidden"}`}
      >
        <div className="mx-auto flex max-w-[860px] items-center justify-start gap-4 overflow-x-auto px-4 py-2.5 no-scrollbar [mask-image:linear-gradient(to_right,black_88%,transparent)] sm:[mask-image:none] md:px-0 md:py-3">
          <div className="flex items-center gap-1 md:gap-2">
            {(
              [
                ...(hayProyectos ? [{ id: "proyectos" as const, label: idioma === "en" ? "Projects" : idioma === "pt" ? "Projetos" : "Proyectos" }] : []),
                { id: "resumen", label: d.pestañas.resumen },
                { id: "tracks", label: d.pestañas.tracks },
                { id: "reglas", label: d.pestañas.reglas },
                { id: "cronograma", label: d.pestañas.cronograma },
              ] as const
            ).map((tab) => {
              const activo = pestaña === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => abrirPestaña(tab.id)}
                  aria-pressed={activo}
                  className={`text-body-sm whitespace-nowrap rounded-full px-3.5 py-2 font-medium transition-all md:px-4 ${
                    activo
                      ? "bg-aisc-forest text-aisc-cream shadow-xs"
                      : "text-aisc-muted hover:bg-aisc-sand/60 hover:text-aisc-ink"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* ------------------------------------------------ CUERPO PRINCIPAL SOBRIO (ESTILO APART) */}
      <section
        className={`mx-auto w-full px-4 py-12 md:px-8 md:py-16 ${
          pestaña === "proyectos" ? "max-w-[1240px]" : "max-w-[860px] px-6"
        }`}
      >
        <div className="min-w-0">
            {/* PESTAÑA 0: PROYECTOS (como Entries en Apart) */}
            {pestaña === "proyectos" && proyectos && (
              <ListaConBuscador proyectos={proyectos} ruta="/defacchackathon/proyectos" lang={idioma} />
            )}

            {/* PESTAÑA 1: RESUMEN */}
            {pestaña === "resumen" && (
              <div className="space-y-12">
                {/* 1. La idea */}
                <div>
                  <h2 className="text-display-2 md:text-display-2-lg text-aisc-ink">
                    {d.resumen.ideaTitulo}
                  </h2>
                  <div className="text-body md:text-body-lg mt-5 space-y-4 text-aisc-ink/85">
                    {d.resumen.ideaParrafos.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </div>

                

                {/* Video oficial del evento (oculto por ahora: MOSTRAR_VIDEO) */}
                {MOSTRAR_VIDEO && (
                <div id="video-hackathon" className="scroll-mt-36 rounded-2xl border border-aisc-forest/20 bg-aisc-sand/40 p-6 md:p-8">
                  <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <span className="text-kicker text-aisc-coral font-bold">
                        {idioma === "en" ? "Official Video" : idioma === "pt" ? "Vídeo Oficial" : "Video oficial"}
                      </span>
                      <h3 className="text-display-3 text-aisc-forest mt-1">
                        {idioma === "en" ? "Official Hackathon Animation" : idioma === "pt" ? "Animação Oficial do Hackathon" : "Animación oficial del hackatón"}
                      </h3>
                    </div>
                    <span className="text-meta text-aisc-muted font-mono">0:30 min</span>
                  </div>
                  <VideoHeroBanner idioma={idioma} />
                </div>
                )}

                {/* 2. Colombia */}
                <div className="rounded-2xl border border-aisc-forest/20 bg-aisc-sand/60 p-6 md:p-8">
                  <h3 className="text-display-3 text-aisc-forest">
                    {d.resumen.colombiaTitulo}
                  </h3>
                  <p className="text-body mt-3 text-aisc-ink/90">
                    {d.resumen.colombiaTexto}
                  </p>
                </div>

                {/* 3. El reto y los 4 requisitos */}
                <div className="border-t border-aisc-line pt-8">
                  <h3 className="text-display-3 md:text-display-3-lg text-aisc-ink">
                    {d.resumen.retoTitulo}
                  </h3>
                  <p className="text-body md:text-body-lg mt-3 text-aisc-ink/85">
                    {d.resumen.retoTexto}
                  </p>

                  <h4 className="text-display-4 mt-8 text-aisc-forest">
                    {d.resumen.cuatroRequisitosTitulo}
                  </h4>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {d.resumen.cuatroRequisitos.map((req, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3.5 rounded-xl border border-aisc-line bg-white p-4 shadow-2xs"
                      >
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-aisc-forest text-sm font-bold text-aisc-cream">
                          {idx + 1}
                        </span>
                        <p className="text-body-sm text-aisc-ink font-medium">{req}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. Quién puede participar */}
                <div className="border-t border-aisc-line pt-8">
                  <h3 className="text-display-3 text-aisc-ink">
                    {d.resumen.quienTitulo}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {d.resumen.quienPuntos.map((pt, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-1.5 size-2 shrink-0 rounded-full bg-aisc-coral" />
                        <span className="text-body-sm text-aisc-ink/90">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 5. Premios */}
                <div className="border-t border-aisc-line pt-8">
                  <div className="mb-4">
                    <h3 className="text-display-3 text-aisc-ink">
                      {d.resumen.premiosTitulo}
                    </h3>
                    <p className="text-body-sm text-aisc-muted mt-1">
                      {idioma === "en"
                        ? "Judges will evaluate submissions and determine the top three projects at the conclusion of the sprint."
                        : idioma === "pt"
                        ? "Os jurados avaliarão as entregas e definirão os três primeiros lugares no encerramento do evento."
                        : "Los jurados evalúan los proyectos y definen los tres primeros lugares al cierre de la jornada."}
                    </p>
                  </div>

                  <PremiosSoberos
                    premios={d.premiosPodio}
                  />
                </div>

                {/* 6. Mascota */}
                <div className="flex flex-col sm:flex-row items-center gap-6 rounded-2xl bg-aisc-forest-deep p-6 text-aisc-sand md:p-8">
                  <img
                    src="/aisc/hackathon/cyberbear-clean.png"
                    alt="Oso de anteojos"
                    width={180}
                    height={277}
                    className="size-36 shrink-0 object-contain drop-shadow-md"
                  />
                  <div>
                    <h3 className="text-display-3 text-aisc-sand">
                      {d.resumen.mascotaTitulo}
                    </h3>
                    <p className="text-body-sm mt-2 text-aisc-sand/85">
                      {d.resumen.mascotaTexto}
                    </p>
                  </div>
                </div>

                {/* 7. Jueces (al final de El reto, con retrato cuadrado estilo /aiincidentresponsesprint) */}
                <div className="border-t border-aisc-line pt-8">
                  <h3 className="text-display-3 text-aisc-ink">
                    {d.reglas.juradosTitulo}
                  </h3>
                  <p className="text-body mt-1 text-aisc-muted">
                    {d.reglas.juradosTexto}
                  </p>

                  <ul className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
                    {d.reglas.jurados.map((j) => (
                      <li key={j.nombre} className="flex flex-col gap-3.5 rounded-[var(--radius)] border border-aisc-line bg-white p-5 shadow-sm">
                        <div className="flex items-center gap-4">
                          {j.foto ? (
                            <div className="relative size-20 shrink-0 overflow-hidden rounded-[10px] bg-aisc-sand">
                              <img
                                src={j.foto}
                                alt={j.nombre}
                                width={160}
                                height={160}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover object-center"
                              />
                            </div>
                          ) : null}
                          <div className="min-w-0">
                            <span className="text-kicker text-aisc-coral font-bold block">
                              {j.rol}
                            </span>
                            <h4 className="text-display-4 mt-0.5 font-semibold text-aisc-forest">
                              {j.url ? (
                                <a
                                  href={j.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="transition-colors hover:text-aisc-coral"
                                >
                                  {j.nombre}
                                </a>
                              ) : (
                                j.nombre
                              )}
                            </h4>
                            <p className="text-meta font-medium text-aisc-muted mt-0.5">
                              {j.afiliacion}
                            </p>
                          </div>
                        </div>
                        <p className="text-body-sm text-aisc-ink/85 leading-relaxed">
                          {typeof j.bio === "string"
                            ? j.bio
                            : j.bio.map((seg, k) =>
                                typeof seg === "string" ? (
                                  seg
                                ) : (
                                  <a
                                    key={k}
                                    href={seg.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-medium text-aisc-forest transition-colors hover:text-aisc-coral"
                                  >
                                    {seg.texto}
                                  </a>
                                ),
                              )}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 8. Patrocinio de Oracle Academy (detalles por anunciar) */}
                <div className="border-t border-aisc-line pt-8">
                  <h3 className="text-display-3 text-aisc-ink">
                    {idioma === "en" ? "Sponsorship" : idioma === "pt" ? "Patrocínio" : "Patrocinio"}
                  </h3>
                  <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center">
                    <a
                      className="block shrink-0 transition-opacity hover:opacity-60"
                      href="https://academy.oracle.com/"
                      rel="noopener noreferrer"
                      target="_blank"
                      title="Oracle Academy"
                    >
                      <img
                        alt="Oracle Academy"
                        className="h-12 w-auto object-contain md:h-14"
                        decoding="async"
                        loading="lazy"
                        height={72}
                        src="/aisc/aliados/oracle-academy.png"
                        width={211}
                      />
                    </a>
                    <p className="text-body text-aisc-ink/85">
                      {idioma === "en"
                        ? "Oracle Academy supports this hackathon: participants get a certification and access to Oracle Academy tools to build their project. They only activate with an @uniandes.edu.co email, so teams need a Uniandes member; we'll help you find one during team formation. More details soon."
                        : idioma === "pt"
                        ? "A Oracle Academy apoia este hackathon: os participantes recebem uma certificação e acesso às ferramentas da Oracle Academy para desenvolver o projeto. Elas só são ativadas com e-mail @uniandes.edu.co, então a equipe precisa de um integrante da Uniandes; ajudamos a encontrar um na formação das equipes. Em breve, mais detalhes."
                        : "Oracle Academy apoya este hackathon: los participantes reciben una certificación y acceso a herramientas de Oracle Academy para desarrollar su proyecto. Solo se activan con correo @uniandes.edu.co, así que el equipo necesita un integrante de Uniandes; les ayudamos a encontrarlo al armar equipos. Muy pronto, más detalles."}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* PESTAÑA 2: KITS Y TRACKS */}
            {pestaña === "tracks" && (
              <div className="space-y-12">
                <div>
                  <h2 className="text-display-2 md:text-display-2-lg text-aisc-ink">
                    {d.kits.tracksTitulo}
                  </h2>
                  <p className="text-body md:text-body-lg mt-3 text-aisc-ink/85">
                    {d.kits.tracksTexto}
                  </p>

                  <div className="mt-8 space-y-8">
                    {d.kits.listaTracks.map((tr) => (
                      <article
                        key={tr.id}
                        id={tr.id}
                        className="scroll-mt-40 rounded-2xl border border-aisc-line bg-white p-6 shadow-xs md:p-8"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-display-3 font-mono font-bold text-aisc-coral">
                            {tr.numero}
                          </span>
                          <h4 className="text-display-3 text-aisc-ink">
                            {tr.titulo}
                          </h4>
                        </div>
                        {tr.subtitulo && (
                          <p className="text-body mt-2 font-medium text-aisc-ink/70">
                            {tr.subtitulo}
                          </p>
                        )}

                        <p className="text-body mt-4 text-aisc-ink/90">
                          {tr.resumen}
                        </p>

                        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-aisc-line/70 pt-5 md:grid-cols-2">
                          <div className="rounded-xl bg-aisc-sand/50 p-4">
                            <span className="text-kicker text-aisc-forest font-bold">
                              {idioma === "en"
                                ? "Getting started"
                                : idioma === "pt"
                                ? "Para começar"
                                : "Para empezar"}
                            </span>
                            <p className="text-body-sm mt-1.5 text-aisc-ink">
                              {tr.paraEmpezar}
                            </p>
                          </div>
                          <div className="rounded-xl bg-aisc-sand/50 p-4">
                            <span className="text-kicker text-aisc-forest font-bold">
                              {idioma === "en"
                                ? "Advanced scope"
                                : idioma === "pt"
                                ? "Com experiência"
                                : "Con experiencia"}
                            </span>
                            <p className="text-body-sm mt-1.5 text-aisc-ink">
                              {tr.conExperiencia}
                            </p>
                          </div>
                        </div>

                        {tr.paraIrMasLejos ? (
                          <div className="mt-3 rounded-xl bg-aisc-cream border border-aisc-line p-4">
                            <span className="text-kicker text-aisc-coral font-bold">
                              {idioma === "en"
                                ? "Going further"
                                : idioma === "pt"
                                ? "Para ir mais longe"
                                : "Para ir más lejos"}
                            </span>
                            <p className="text-body-sm mt-1.5 text-aisc-ink">
                              {tr.paraIrMasLejos}
                            </p>
                          </div>
                        ) : null}

                        {/* Recursos y Datasets */}
                        <div className="mt-5 pt-4 border-t border-aisc-line/60">
                          <span className="text-kicker text-aisc-muted">
                            {idioma === "en"
                              ? "Starter datasets, benchmarks & repositories:"
                              : idioma === "pt"
                              ? "Datasets, benchmarks e repositórios de partida:"
                              : "Datasets, benchmarks y repositorios de partida:"}
                          </span>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {tr.recursos.map((rec) => (
                              <a
                                key={rec.url}
                                href={rec.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-meta inline-flex items-center gap-1.5 rounded-full border border-aisc-forest/30 bg-aisc-sand/30 px-3 py-1 font-medium text-aisc-forest transition-colors hover:border-aisc-forest hover:bg-aisc-forest hover:text-aisc-sand"
                              >
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                  <polyline points="15 3 21 3 21 9" />
                                  <line x1="10" y1="14" x2="21" y2="3" />
                                </svg>
                                {rec.label}
                              </a>
                            ))}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* PESTAÑA 3: PREMIOS Y EVALUACIÓN */}
            {pestaña === "reglas" && (
              <div className="space-y-12">
                {/* Premios */}
                <div>
                  <h2 className="text-display-2 md:text-display-2-lg text-aisc-ink">
                    {d.resumen.premiosTitulo}
                  </h2>
                  <p className="text-body mt-2 mb-6 text-aisc-muted">
                    {idioma === "en"
                      ? "Prizes are awarded based on the judges' evaluation of impact potential and innovation, execution quality, presentation and clarity, and responsible use."
                      : idioma === "pt"
                      ? "Os prêmios são concedidos com base na avaliação dos jurados em potencial de impacto e inovação, qualidade de execução, apresentação e clareza, e uso responsável."
                      : "Los premios se asignan con base en la evaluación de los jurados sobre impacto potencial e innovación, calidad de ejecución, presentación y claridad, y uso responsable."}
                  </p>

                  <PremiosSoberos
                    premios={d.premiosPodio}
                  />
                </div>

                {/* Reglas de uso responsable */}
                <div className="border-t border-aisc-line pt-8">
                  <h3 className="text-display-3 text-aisc-ink">
                    {d.reglas.tituloSeguridad}
                  </h3>
                  <div className="mt-6 space-y-4">
                    {d.reglas.reglasSeguridad.map((regla, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-4 rounded-xl border border-red-200 bg-red-50/50 p-4 text-aisc-ink"
                      >
                        <span className="mt-0.5 text-lg text-red-600 font-bold" aria-hidden="true">
                          ⚠
                        </span>
                        <p className="text-body-sm leading-relaxed">{regla}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Entregables */}
                <div className="border-t border-aisc-line pt-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-display-3 text-aisc-ink">
                      {d.reglas.entregablesTitulo}
                    </h3>
                    <span className="text-meta font-bold text-aisc-coral">
                      {d.reglas.entregablesHora}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {d.reglas.entregables.map((ent, i) => (
                      <li key={i} className="flex items-start gap-3 rounded-xl border border-aisc-line bg-white p-4">
                        <span className="mt-1 size-2 rounded-full bg-aisc-forest shrink-0" />
                        <span className="text-body-sm font-medium text-aisc-ink">{ent}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Criterios de evaluación */}
                <div className="border-t border-aisc-line pt-8">
                  <h3 className="text-display-3 text-aisc-ink">
                    {d.reglas.criteriosTitulo}
                  </h3>
                  <p className="text-body mt-2 text-aisc-muted">
                    {d.reglas.criteriosTexto}
                  </p>

                  <div className="mt-6 space-y-3">
                    {d.reglas.criterios.map((c) => (
                      <div
                        key={c.nombre}
                        className="rounded-xl border border-aisc-line bg-aisc-sand/30 p-4 md:p-5"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="min-w-0">
                            <h4 className="text-display-4 font-semibold text-aisc-ink">
                              {c.nombre}
                            </h4>
                            <p className="text-body-sm mt-1 text-aisc-muted">
                              {c.descripcion}
                            </p>
                          </div>
                          <span className="text-display-3 tabular-nums font-bold text-aisc-coral shrink-0">
                            {c.peso}
                          </span>
                        </div>
                        {c.niveles && (
                          <div className="mt-4 grid gap-2 sm:grid-cols-3">
                            {(
                              [
                                ["1", c.niveles.n1],
                                ["3", c.niveles.n3],
                                ["5", c.niveles.n5],
                              ] as const
                            ).map(([n, texto]) => (
                              <div
                                key={n}
                                className="flex gap-3 rounded-lg border border-aisc-line bg-white/60 p-3"
                              >
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-aisc-coral text-body-sm font-bold text-white tabular-nums">
                                  {n}
                                </span>
                                <p className="text-body-sm text-aisc-ink">
                                  {texto}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  {d.reglas.criteriosNota && (
                    <p className="text-body-sm mt-4 rounded-lg border-l-4 border-aisc-coral bg-aisc-sand/30 p-4 text-aisc-ink">
                      {d.reglas.criteriosNota}
                    </p>
                  )}
                </div>

                {/* Dinámica de finalistas */}
                <div className="rounded-2xl border border-aisc-forest/20 bg-aisc-sand/70 p-6 md:p-8">
                  <h3 className="text-display-3 text-aisc-forest">
                    {d.reglas.finalistasTitulo}
                  </h3>
                  <p className="text-body mt-3 text-aisc-ink/90 leading-relaxed">
                    {d.reglas.finalistasTexto}
                  </p>
                </div>
              </div>
            )}

            {/* PESTAÑA 4: CRONOGRAMA Y FAQ */}
            {pestaña === "cronograma" && (
              <div className="space-y-12">
                {/* Minuto a minuto */}
                <div>
                  <h2 className="text-display-2 md:text-display-2-lg text-aisc-ink">
                    {d.cronograma.titulo}
                  </h2>
                  <p className="text-body mt-2 text-aisc-muted">
                    {d.cronograma.subtitulo}
                  </p>

                  <div className="mt-8 space-y-3">
                    {d.cronograma.agenda.map((ag) => (
                      <div
                        key={ag.hora}
                        className={`flex flex-col sm:flex-row sm:items-start gap-4 rounded-xl border p-4 transition-colors ${
                          ag.destacado
                            ? "border-aisc-coral/40 bg-aisc-sand/60"
                            : "border-aisc-line bg-white"
                        }`}
                      >
                        <time className="text-display-4 font-mono font-bold text-aisc-forest shrink-0 sm:w-28">
                          {ag.hora}
                        </time>
                        <div className="min-w-0">
                          <h4 className="text-display-4 font-semibold text-aisc-ink">
                            {ag.actividad}
                          </h4>
                          <p className="text-body-sm text-aisc-muted mt-1">
                            {ag.detalle}
                          </p>
                          {ag.enlace ? (
                            <a
                              href={ag.enlace.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-body-sm mt-2 inline-flex items-center gap-1.5 rounded-full border border-aisc-forest/40 px-3 py-1 font-medium text-aisc-forest transition-colors hover:bg-aisc-forest/10"
                            >
                              {ag.enlace.texto} <span aria-hidden>↗</span>
                            </a>
                          ) : null}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Calendario previo */}
                <div className="border-t border-aisc-line pt-8">
                  <h3 className="text-display-3 text-aisc-ink">
                    {d.cronograma.calendarioPrevioTitulo}
                  </h3>
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {d.cronograma.calendarioPrevio.map((cal, i) => (
                      <div key={i} className="rounded-xl border border-aisc-line bg-aisc-sand/40 p-4">
                        <span className="text-kicker text-aisc-coral font-bold">{cal.fecha}</span>
                        <p className="text-body-sm font-medium text-aisc-ink mt-1">{cal.hito}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Preguntas frecuentes */}
                <div className="border-t border-aisc-line pt-8">
                  <h3 className="text-display-3 text-aisc-ink">
                    {d.cronograma.faqTitulo}
                  </h3>
                  <div className="mt-6 space-y-4">
                    {d.cronograma.faqs.map((faq) => (
                      <details key={faq.q} className="group rounded-2xl border border-aisc-line bg-white p-5">
                        <summary className="text-display-4 cursor-pointer font-semibold text-aisc-ink list-none flex items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                          <span>{faq.q}</span>
                          <span className="text-aisc-coral text-xl font-bold transition-transform group-open:rotate-45">
                            +
                          </span>
                        </summary>
                        <p className="text-body-sm text-aisc-ink/80 mt-3 pt-3 border-t border-aisc-line/60 leading-relaxed">
                          {faq.a}
                        </p>
                      </details>
                    ))}
                  </div>
                </div>
              </div>
            )}
        </div>
      </section>

      <SiteFooter idioma={idioma} />
    </main>
  );
}
