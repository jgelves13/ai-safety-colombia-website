import type { Metadata } from "next";
import SeminarioOpinionForm from "@/components/seminario-opinion-form";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { HERO_CORNER_CLASS, HERO_INNER, HERO_SECTION, PAGE_SHELL } from "@/components/ui";
import { DATOS_SEMINARIO, type SeminarioId } from "@/lib/seminarios-confirmar";

/* Encuesta anónima para quienes no alcanzaron la asistencia del certificado.
   Sin enlazar desde ningún lado y con noindex: se llega por el correo. */
export const metadata: Metadata = {
  title: "Cuéntanos cómo te fue",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const HERO: Record<SeminarioId, string> = {
  tecnico: "/aisc/patterns/aisc-hero-seminario-tecnico.svg?v=2",
  futuro: "/aisc/patterns/aisc-hero-seminario-futuro.svg?v=2",
};

const RUTA: Record<SeminarioId, string> = {
  tecnico: "/seminarios/tecnico",
  futuro: "/seminarios/futuro-y-riesgos",
};

export default async function Opinion({
  searchParams,
}: {
  searchParams: Promise<{ s?: string }>;
}) {
  const { s } = await searchParams;
  const seminario: SeminarioId | null = s === "tecnico" || s === "futuro" ? s : null;
  const d = seminario ? DATOS_SEMINARIO[seminario] : null;

  return (
    <main className={PAGE_SHELL}>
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
          src={seminario ? HERO[seminario] : "/aisc/patterns/aisc-hero-programas.svg"}
        />
        <SiteHeader active={seminario ? RUTA[seminario] : undefined} />
        <div className={HERO_INNER}>
          <div className="flex max-w-[760px] flex-col gap-5">
            <span className="text-kicker text-aisc-sand/70">
              {d ? d.nombre : "Seminarios de AI Safety Colombia"}
            </span>
            <h1 className="text-display-1 md:text-display-1-lg text-balance text-aisc-sand">
              Cuéntanos cómo te fue
            </h1>
            <p className="text-body md:text-body-lg max-w-[660px] text-aisc-sand/90">
              Cinco minutos y cinco preguntas. La encuesta es anónima: no te pedimos nombre ni correo.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-aisc-sand">
        <div className="mx-auto w-full max-w-[900px] px-6 pt-12 pb-16 md:px-8 md:pt-16 md:pb-20">
          {seminario ? (
            <SeminarioOpinionForm seminario={seminario} />
          ) : (
            <div className="rounded-lg border border-aisc-ink bg-aisc-cream p-6 md:p-9 lg:p-11">
              <h2 className="text-display-3 md:text-display-3-lg text-balance text-aisc-ink">
                Este enlace no sirve.
              </h2>
              <p className="text-body-sm mt-4 text-aisc-ink">
                Ábrelo directamente desde el correo que te enviamos o escríbenos a{" "}
                <a
                  className="text-aisc-forest transition-colors hover:text-aisc-coral"
                  href="mailto:equipo@aisafetycolombia.org"
                >
                  equipo@aisafetycolombia.org
                </a>
                .
              </p>
            </div>
          )}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
