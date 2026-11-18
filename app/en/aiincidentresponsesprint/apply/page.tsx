import type { Metadata } from "next";
import Link from "next/link";
import HackathonApplyForm from "@/components/hackathon-apply-form";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { HERO_CORNER_CLASS, HERO_INNER, HERO_SECTION, PAGE_SHELL } from "@/components/ui";
import { CIERRE_TEXTO_IDIOMA, aplicacionesCerradas } from "@/app/aiincidentresponsesprint/datos";
import { paseValido } from "@/lib/pase";
import { alternativas } from "@/lib/idiomas";

export const metadata: Metadata = {
  title: "Apply to the AI Incident Response Sprint",
  description:
    "Application form for the in-person Bogotá hub of the AI Incident Response Sprint, 11 to 13 September 2026. Applications have closed.",
  alternates: { canonical: "/en/aiincidentresponsesprint/apply", languages: alternativas("/en/aiincidentresponsesprint/apply") },
};

/* La página tiene que preguntarle la hora al servidor en cada visita: si se
   prerenderizara, el cierre del 6 de septiembre quedaría congelado. */
export const dynamic = "force-dynamic";

/* El pase extemporáneo llega por la URL: `?pase=<clave>`. Solo reabre el
   formulario para quien traiga el enlace; para el resto el cierre sigue igual. */
export default async function Apply({
  searchParams,
}: {
  searchParams: Promise<{ pase?: string }>;
}) {
  const { pase } = await searchParams;
  const cerrado = aplicacionesCerradas() && !paseValido(pase);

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
          src="/aisc/patterns/aisc-hero-hackathon.svg"
        />
        <SiteHeader active="/en/aiincidentresponsesprint" />
        <div className={HERO_INNER}>
          <div className="flex max-w-[760px] flex-col gap-5">
            <span className="text-kicker text-aisc-sand/70">AI Incident Response Sprint · 11 to 13 September</span>
            <h1 className="text-display-1 md:text-display-1-lg text-balance text-aisc-sand">
              Apply to the Bogotá hub
            </h1>
            <p className="text-body md:text-body-lg max-w-[660px] text-aisc-sand/90">
              {CIERRE_TEXTO_IDIOMA.en}{!cerrado ? " It takes about twenty minutes. The only thing to think through beforehand is which track interests you and what you would like to work on in it." : null}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-aisc-sand">
        <div className="mx-auto w-full max-w-[900px] px-6 pt-12 pb-16 md:px-8 md:pt-16 md:pb-20">
          {!cerrado ? (
            <div className="mb-8 flex flex-col gap-3">
              <p className="text-body-sm text-aisc-ink">
                Over the weekend you get a place to work, meals, a place to stay if you are coming from another city, connectivity and mentors in the room. Places are
                limited, so there is a selection process.
              </p>
              <p className="text-body-sm text-aisc-ink">
                If you would rather see what it is about first,{" "}
                <Link
                  className="text-aisc-forest underline underline-offset-[3px] transition-colors hover:text-aisc-forest-deep"
                  href="/en/aiincidentresponsesprint"
                >
                  here is the detail of the sprint
                </Link>
                .
              </p>
            </div>
          ) : null}
          <HackathonApplyForm cerrado={cerrado} pase={pase} idioma="en" />
        </div>
      </section>
      <SiteFooter idioma="en" />
    </main>
  );
}
