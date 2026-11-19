"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import SelectorIdioma from "./selector-idioma";
import { BANDERA } from "./banderas";
import { EVENTO_MENU } from "@/components/abrir-menu";
import { IDIOMAS_LISTOS, INICIO, NOMBRE_IDIOMA, type EntradaMenu, type HijoMenu, type Idioma, idiomaDe, menuAgrupado, rutaEn } from "@/lib/idiomas";

/* Seis entradas, en el orden en que alguien nuevo las necesita: los programas
   (los tres hackatones y los dos seminarios, en un submenú como el «Programs»
   de Apart), los eventos, lo que sale de acá, con qué estudiar, cómo entrar y
   quiénes somos. Los nombres y las direcciones de los tres idiomas están en
   lib/idiomas.ts. */

/* The floating header is scroll-linked rather than a toggle: opacity tracks the
   band below, and the lift and scale ride the same progress. Read off the
   original, which sits at opacity .417 / -3.71px / .996 at y=300 and lands
   fully open by y=500. */
const REVEAL_START = 160;
const REVEAL_END = 500;

const PANEL_ID = "site-nav-mobile";

const ABRIR_MENU: Record<Idioma, string> = {
  es: "Abrir menú",
  en: "Open menu",
  pt: "Abrir menu",
};

const CERRAR_MENU: Record<Idioma, string> = {
  es: "Cerrar menú",
  en: "Close menu",
  pt: "Fechar menu",
};

const IR_AL_INICIO: Record<Idioma, string> = {
  es: "AI Safety Colombia, inicio",
  en: "AI Safety Colombia, home",
  pt: "AI Safety Colombia, início",
};

const IDIOMA_TITULO: Record<Idioma, string> = {
  es: "Idioma",
  en: "Language",
  pt: "Idioma",
};

const MENU_TITULO: Record<Idioma, string> = {
  es: "Menú",
  en: "Menu",
  pt: "Menu",
};

const PILDORA = "text-body-sm whitespace-nowrap rounded-full px-3 py-1.5 text-aisc-sand transition-colors hover:bg-aisc-sand/10";

/* Los hijos de un submenú, juntos por sección y en el orden de lib/idiomas.ts.
   Los que no tienen sección van todos en un solo grupo sin nombre. */
function porSeccion(hijos: HijoMenu[]): [string, HijoMenu[]][] {
  const grupos = new Map<string, HijoMenu[]>();
  for (const h of hijos) {
    const clave = h.seccion ?? "";
    if (!grupos.has(clave)) grupos.set(clave, []);
    grupos.get(clave)!.push(h);
  }
  return [...grupos.entries()];
}

/* Una opción del submenú, como en el de Apart: el nombre del programa y
   debajo, más tenue, cuándo y con quién. */
function Opcion({ h, active, cerrar }: { h: HijoMenu; active?: string; cerrar: () => void }) {
  const actual = h.href === active;
  return (
    <Link
      href={h.href}
      aria-current={actual ? "page" : undefined}
      onClick={cerrar}
      className={`flex flex-col gap-0.5 rounded-xl px-3.5 py-2.5 text-aisc-sand transition-colors hover:bg-aisc-sand/10 focus-visible:outline-2 focus-visible:outline-aisc-sand/60${
        actual ? " bg-aisc-sand/10" : ""
      }`}
    >
      <span className="text-body-sm leading-snug font-medium">{h.label}</span>
      {h.detalle ? <span className="text-[0.8125rem] leading-snug text-aisc-sand/60">{h.detalle}</span> : null}
    </Link>
  );
}

/* El submenú de escritorio: abre al pasar el mouse y al hacer clic, y se
   cierra con Escape o al hacer clic afuera. Si sus páginas tienen sección
   (Programas: hackatones y seminarios), cada sección va en su columna. */
function Submenu({
  entrada,
  active,
  escuchar = false,
}: {
  entrada: Extract<EntradaMenu, { hijos: unknown }>;
  active?: string;
  /** Solo el encabezado de arriba responde cuando el pie pide abrir el menú. */
  escuchar?: boolean;
}) {
  const [abierto, setAbierto] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const caja = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const dentro = entrada.hijos.some((h) => h.href === active);
  const secciones = porSeccion(entrada.hijos);

  useEffect(() => {
    if (!escuchar) return;
    const abrir = (e: Event) => {
      if ((e as CustomEvent<string>).detail === entrada.label && window.matchMedia("(min-width: 80rem)").matches) {
        setAbierto(true);
        boton.current?.focus({ preventScroll: true });
      }
    };
    window.addEventListener(EVENTO_MENU, abrir);
    return () => window.removeEventListener(EVENTO_MENU, abrir);
  }, [escuchar, entrada.label]);

  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!caja.current?.contains(t) && !panel.current?.contains(t)) setAbierto(false);
    };
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAbierto(false);
    };
    document.addEventListener("pointerdown", fuera);
    document.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("pointerdown", fuera);
      document.removeEventListener("keydown", tecla);
    };
  }, [abierto]);

  /* La caja se dibuja en el body, fija bajo el botón, y no dentro del
     encabezado: así ningún contenedor con overflow-hidden la recorta ni la
     tapa lo que viene después, sea cual sea la página. */
  useLayoutEffect(() => {
    if (!abierto) {
      setPos(null);
      return;
    }
    const ubicar = () => {
      const r = boton.current?.getBoundingClientRect();
      if (r) setPos({ top: r.bottom, left: r.left });
    };
    ubicar();
    window.addEventListener("scroll", ubicar, { passive: true });
    window.addEventListener("resize", ubicar, { passive: true });
    return () => {
      window.removeEventListener("scroll", ubicar);
      window.removeEventListener("resize", ubicar);
    };
  }, [abierto]);

  return (
    <div
      ref={caja}
      className="relative"
      onMouseEnter={() => setAbierto(true)}
      onMouseLeave={() => setAbierto(false)}
    >
      <button
        ref={boton}
        type="button"
        aria-expanded={abierto}
        onClick={() => setAbierto((v) => !v)}
        className={`${PILDORA} inline-flex items-center gap-1${dentro ? " bg-aisc-sand/15" : ""}`}
      >
        {entrada.label}
        <svg
          viewBox="0 0 24 24"
          width="14"
          height="14"
          fill="currentColor"
          aria-hidden="true"
          className={`transition-transform ${abierto ? "rotate-180" : ""}`}
        >
          <path d="M12 13.172l4.95-4.95 1.414 1.414L12 16 5.636 9.636 7.05 8.222z" />
        </svg>
      </button>
      {/* El pt-2 es el puente invisible entre el botón y la caja, para que el
          mouse no la cierre al bajar. */}
      {abierto && pos ? createPortal(
      <div ref={panel} style={{ top: pos.top, left: pos.left }} className="fixed z-[55] pt-2 text-aisc-sand">
        {secciones.length > 1 ? (
          <div className="grid w-[38rem] grid-cols-2 divide-x divide-aisc-sand/12 rounded-2xl bg-aisc-forest-deep p-2 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)] ring-1 ring-aisc-sand/12">
            {secciones.map(([nombre, hijos]) => (
              <div key={nombre} className="flex flex-col px-1.5 first:pl-0 last:pr-0">
                <p className="px-3.5 pt-2.5 pb-1.5 text-[0.8125rem] text-aisc-sand/55">{nombre}</p>
                <ul className="flex flex-col">
                  {hijos.map((h) => (
                    <li key={h.href}>
                      <Opcion h={h} active={active} cerrar={() => setAbierto(false)} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <ul className="flex w-72 flex-col rounded-2xl bg-aisc-forest-deep p-1.5 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)] ring-1 ring-aisc-sand/12">
            {entrada.hijos.map((h) => (
              <li key={h.href}>
                <Opcion h={h} active={active} cerrar={() => setAbierto(false)} />
              </li>
            ))}
          </ul>
        )}
      </div>,
      document.body,
      ) : null}
    </div>
  );
}

function Nav({
  idioma,
  active,
  className,
  escuchar = false,
}: {
  idioma: Idioma;
  active?: string;
  className: string;
  escuchar?: boolean;
}) {
  return (
    <nav className={className}>
      {menuAgrupado(idioma).map((item) => {
        if ("hijos" in item) return <Submenu key={item.label} entrada={item} active={active} escuchar={escuchar} />;
        const current = item.href === active;
        return (
          <Link
            key={item.href}
            aria-current={current ? "page" : undefined}
            className={`${PILDORA}${current ? " bg-aisc-sand/15" : ""}`}
            href={item.href}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function MenuButton({
  idioma,
  abierto,
  onClick,
}: {
  idioma: Idioma;
  abierto: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={abierto ? CERRAR_MENU[idioma] : ABRIR_MENU[idioma]}
      aria-expanded={abierto}
      aria-controls={PANEL_ID}
      onClick={onClick}
      className="flex h-11 w-11 items-center justify-center rounded-[var(--radius)] text-aisc-sand transition-colors hover:bg-aisc-sand/10 xl:hidden"
    >
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" aria-hidden="true" className="remixicon">
        <path d="M3 4H21V6H3V4ZM3 11H21V13H3V11ZM3 18H21V20H3V18Z" />
      </svg>
    </button>
  );
}

function Logo({ idioma }: { idioma: Idioma }) {
  return (
    <Link aria-label={IR_AL_INICIO[idioma]} className="flex shrink-0 items-center" href={INICIO[idioma]}>
      {/* el lockup va en su version crema porque el encabezado siempre se
          apoya sobre bloque verde, tanto en el hero como en la pastilla */}
      <img
        src="/aisc/logo-lockup-crema.png"
        alt="AI Safety Colombia"
        width={1400}
        height={420}
        className="h-8 w-auto md:h-9"
      />
    </Link>
  );
}

/* El panel que abre el botón de menú en pantallas chicas. Vive fuera de los dos
   encabezados: el flotante se apaga con inert mientras baja, y el panel no puede
   heredar eso. */
function PanelMovil({
  idioma,
  active,
  ruta,
  abierto,
  cerrar,
}: {
  idioma: Idioma;
  active?: string;
  ruta: string;
  abierto: boolean;
  cerrar: () => void;
}) {
  const panel = useRef<HTMLDivElement>(null);

  /* Escape cierra, y mientras esté abierto la página de atrás no se desplaza. */
  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") cerrar();
    };
    const previo = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    panel.current?.focus();
    return () => {
      document.body.style.overflow = previo;
      window.removeEventListener("keydown", onKey);
    };
  }, [abierto, cerrar]);

  return (
    <div
      id={PANEL_ID}
      ref={panel}
      tabIndex={-1}
      aria-hidden={!abierto}
      inert={!abierto ? true : undefined}
      className={`fixed inset-0 z-[60] flex flex-col bg-aisc-forest-deep text-aisc-sand transition-opacity duration-200 ease-out xl:hidden motion-reduce:transition-none ${
        abierto ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div className="flex h-16 shrink-0 items-center justify-between px-4">
        <Logo idioma={idioma} />
        <button
          type="button"
          aria-label={CERRAR_MENU[idioma]}
          onClick={cerrar}
          className="flex h-11 w-11 items-center justify-center rounded-[var(--radius)] text-aisc-sand transition-colors hover:bg-aisc-sand/10"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
            <path d="M12 10.586l4.95-4.95 1.414 1.414-4.95 4.95 4.95 4.95-1.414 1.414-4.95-4.95-4.95 4.95-1.414-1.414 4.95-4.95-4.95-4.95L7.05 5.636z" />
          </svg>
        </button>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto px-4 pb-10">
        <nav aria-label={MENU_TITULO[idioma]} className="flex flex-col">
          {menuAgrupado(idioma).map((item) => {
            if ("hijos" in item) {
              return (
                <div key={item.label} className="flex flex-col border-b border-aisc-sand/12 py-4">
                  <span className="text-display-4">{item.label}</span>
                  {porSeccion(item.hijos).map(([nombre, hijos]) => (
                    <div key={nombre} className="mt-2 flex flex-col">
                      {nombre ? <span className="text-body-sm mt-2 pl-4 text-aisc-sand/55">{nombre}</span> : null}
                      {hijos.map((h) => (
                        <Link
                          key={h.href}
                          href={h.href}
                          onClick={cerrar}
                          aria-current={h.href === active ? "page" : undefined}
                          className={`text-body flex flex-col py-2 pl-4 transition-colors hover:text-aisc-coral${
                            h.href === active ? " text-aisc-coral" : ""
                          }`}
                        >
                          <span>{h.label}</span>
                          {h.detalle ? <span className="text-body-sm text-aisc-sand/60">{h.detalle}</span> : null}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              );
            }
            const current = item.href === active;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={cerrar}
                aria-current={current ? "page" : undefined}
                className={`text-display-4 border-b border-aisc-sand/12 py-4 transition-colors hover:text-aisc-coral${
                  current ? " text-aisc-coral" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {IDIOMAS_LISTOS.length > 1 ? (
        <div className="flex flex-col gap-3">
          <span className="text-kicker text-aisc-sand/60">{IDIOMA_TITULO[idioma]}</span>
          <div className="flex flex-wrap gap-2">
            {IDIOMAS_LISTOS.map((i) => {
              const Bandera = BANDERA[i];
              const actual = i === idioma;
              return (
                <Link
                  key={i}
                  href={rutaEn(i, ruta)}
                  hrefLang={i}
                  onClick={cerrar}
                  aria-current={actual ? "true" : undefined}
                  className={`text-body-sm inline-flex min-h-11 items-center gap-2 rounded-full border px-4 transition-colors ${
                    actual
                      ? "border-aisc-sand/40 bg-aisc-sand/12 text-aisc-sand"
                      : "border-aisc-sand/20 text-aisc-sand/80 hover:bg-aisc-sand/10"
                  }`}
                >
                  <Bandera />
                  {NOMBRE_IDIOMA[i]}
                </Link>
              );
            })}
          </div>
        </div>
        ) : null}
      </div>
    </div>
  );
}

/**
 * The two headers the design ships with: one parked in the hero, and one that
 * floats in as a pill once the hero header has scrolled away.
 */
export default function SiteHeader({ active }: { active?: string }) {
  const floating = useRef<HTMLElement>(null);
  const ruta = usePathname() ?? "/";
  const idioma = idiomaDe(ruta);
  const [abierto, setAbierto] = useState(false);

  /* Al cambiar de página el panel se cierra solo. */
  useEffect(() => {
    setAbierto(false);
  }, [ruta]);

  /* Cuando el pie pide un submenú y no hay barra de escritorio, se abre el
     panel, que trae los mismos grupos. */
  useEffect(() => {
    const abrir = () => {
      if (!window.matchMedia("(min-width: 80rem)").matches) setAbierto(true);
    };
    window.addEventListener(EVENTO_MENU, abrir);
    return () => window.removeEventListener(EVENTO_MENU, abrir);
  }, []);

  useEffect(() => {
    const el = floating.current;
    if (!el) return;

    let frame = 0;
    const apply = () => {
      frame = 0;
      const span = REVEAL_END - REVEAL_START;
      const p = Math.min(1, Math.max(0, (window.scrollY - REVEAL_START) / span));
      el.style.opacity = String(p);
      el.style.transform = `translate3d(0, ${(-8 * (1 - p)).toFixed(2)}px, 0) scale(${(0.992 + 0.008 * p).toFixed(3)})`;

      /* only hand the pill back to the pointer and the a11y tree once it has
         fully arrived — a half-faded header should not be clickable */
      const open = p >= 1;
      el.classList.toggle("pointer-events-none", !open);
      el.classList.toggle("pointer-events-auto", open);
      el.setAttribute("aria-hidden", open ? "false" : "true");
      el.toggleAttribute("inert", !open);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-20 px-4 py-4 xl:px-20">
        {/* Las ilustraciones del hero suben hasta el borde superior y sus
            líneas pasan por detrás del logo, del menú y de la pastilla de
            idioma. Este velo las aparta sin moverlas: el encabezado es z-20 y
            abre contexto, así que un hijo en -z-10 pinta encima del dibujo
            (z-0) y debajo del propio encabezado. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-aisc-forest-deep via-aisc-forest-deep/55 to-aisc-forest-deep/0"
        />
        <div className="mx-auto flex h-12 w-full max-w-md items-center gap-4 text-aisc-sand md:h-14 md:max-w-[1440px] md:gap-8">
          <Logo idioma={idioma} />
          <Nav idioma={idioma} active={active} escuchar className="hidden items-center gap-0.5 xl:flex 2xl:gap-2 ml-1" />
          <div className="ml-auto flex items-center gap-2">
            <SelectorIdioma />
            <MenuButton idioma={idioma} abierto={abierto} onClick={() => setAbierto((v) => !v)} />
          </div>
        </div>
      </header>
      <header
        ref={floating}
        aria-hidden="true"
        inert
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 transition-[opacity,transform] duration-200 ease-out will-change-[opacity,transform] motion-reduce:transition-none md:px-6 md:pt-5 pointer-events-none"
        style={{ opacity: 0, transform: "translate3d(0, -8.00px, 0) scale(0.992)" }}
      >
        <div className="mx-auto flex h-14 w-full max-w-md items-center gap-4 rounded-full px-4 text-aisc-sand shadow-[0_12px_40px_-12px_rgba(20,54,32,0.55)] md:h-[68px] md:max-w-[1400px] md:gap-8 md:px-10 bg-aisc-forest-deep">
          <Logo idioma={idioma} />
          <Nav idioma={idioma} active={active} className="hidden items-center gap-0.5 xl:flex 2xl:gap-2 ml-auto" />
          <div className="ml-auto flex items-center gap-2 xl:ml-0">
            <SelectorIdioma />
            <MenuButton idioma={idioma} abierto={abierto} onClick={() => setAbierto((v) => !v)} />
          </div>
        </div>
      </header>
      <PanelMovil
        idioma={idioma}
        active={active}
        ruta={ruta}
        abierto={abierto}
        cerrar={() => setAbierto(false)}
      />
    </>
  );
}
