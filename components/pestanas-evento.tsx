"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* Las pestañas de las páginas de hackatón, como las del Defensive
   Acceleration Hackathon: una barra que se pega bajo la pastilla del sitio y
   un cuerpo que cambia según la pestaña. Cada pestaña recibe sus secciones ya
   armadas en el servidor.

   Las direcciones con ancla siguen sirviendo: una pestaña declara qué anclas
   viven dentro de ella y, si la página llega con una de esas, se abre esa
   pestaña y se baja hasta el ancla. #proyectos lleva al comienzo de las
   pestañas con la lista abierta. */

export type PestanaEvento = {
  id: string;
  label: string;
  /** Los id de sección que viven en esta pestaña. */
  anclas?: string[];
  contenido: ReactNode;
};

const FONDOS = {
  white: "bg-white/95 before:bg-white",
  cream: "bg-aisc-cream/95 before:bg-aisc-cream",
} as const;

/** La barra fija del sitio mide 72px y 88px desde md. */
function alturaBarra() {
  return window.innerWidth >= 768 ? 88 : 72;
}

export default function PestanasEvento({
  tabs,
  inicial,
  fondo = "white",
  etiqueta,
}: {
  tabs: PestanaEvento[];
  inicial?: string;
  fondo?: keyof typeof FONDOS;
  etiqueta: string;
}) {
  const [pestaña, setPestaña] = useState(inicial ?? tabs[0]?.id);
  const inicio = useRef<HTMLDivElement>(null);
  const [pegada, setPegada] = useState(false);

  useEffect(() => {
    const el = inicio.current;
    if (!el) return;
    const medir = () => setPegada(el.getBoundingClientRect().top <= alturaBarra() + 1);
    medir();
    window.addEventListener("scroll", medir, { passive: true });
    window.addEventListener("resize", medir, { passive: true });
    return () => {
      window.removeEventListener("scroll", medir);
      window.removeEventListener("resize", medir);
    };
  }, []);

  const subirAlInicio = (siempre: boolean) => {
    const el = inicio.current;
    if (!el) return;
    const tope = el.getBoundingClientRect().top + window.scrollY - alturaBarra();
    if (siempre || window.scrollY > tope) window.scrollTo({ top: tope, behavior: "smooth" });
  };

  const abrirPestaña = (id: string, siempre = false) => {
    setPestaña(id);
    subirAlInicio(siempre);
  };

  /* Lo que trae la dirección: #proyectos, el id de una pestaña o el de una
     sección que vive dentro de alguna. */
  useEffect(() => {
    const seguirAncla = () => {
      const ancla = decodeURIComponent(window.location.hash.slice(1));
      if (!ancla) return;
      if (ancla === "proyectos" || tabs.some((t) => t.id === ancla && !t.anclas?.includes(ancla))) {
        const tab = tabs.find((t) => t.id === ancla);
        if (tab) abrirPestaña(tab.id, true);
        return;
      }
      const tab = tabs.find((t) => t.anclas?.includes(ancla));
      if (!tab) return;
      setPestaña(tab.id);
      /* Espera a que la pestaña se pinte para que la sección exista. */
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const el = document.getElementById(ancla);
          if (!el) return;
          const tope = el.getBoundingClientRect().top + window.scrollY - alturaBarra() - 64;
          window.scrollTo({ top: tope, behavior: "smooth" });
        }),
      );
    };
    seguirAncla();
    window.addEventListener("hashchange", seguirAncla);
    return () => window.removeEventListener("hashchange", seguirAncla);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const actual = tabs.find((t) => t.id === pestaña) ?? tabs[0];

  return (
    <>
      <div ref={inicio} id="proyectos" aria-hidden="true" />
      <nav
        aria-label={etiqueta}
        className={`sticky top-[72px] z-40 border-b border-aisc-line backdrop-blur-md md:top-[88px] md:px-12 before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:h-[72px] md:before:h-[88px] ${FONDOS[fondo]} ${pegada ? "before:block" : "before:hidden"}`}
      >
        <div className="mx-auto flex max-w-[860px] items-center justify-start gap-4 overflow-x-auto sm:justify-center px-4 py-2.5 no-scrollbar [mask-image:linear-gradient(to_right,black_88%,transparent)] sm:[mask-image:none] md:px-0 md:py-3">
          <div className="flex items-center gap-1 md:gap-2">
            {tabs.map((tab) => {
              const activo = actual?.id === tab.id;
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
      <div key={actual?.id}>{actual?.contenido}</div>
    </>
  );
}
