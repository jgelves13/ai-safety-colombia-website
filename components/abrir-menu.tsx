"use client";

/* El pie no repite los submenús del encabezado: muestra el nombre del grupo
   (Programas) y, al tocarlo, sube la página y abre ese mismo menú arriba. */

/** El aviso que el encabezado escucha para abrir el submenú con ese rótulo. */
export const EVENTO_MENU = "aisc:abrir-menu";

export function abrirMenu(grupo: string) {
  const avisar = () => window.dispatchEvent(new CustomEvent(EVENTO_MENU, { detail: grupo }));
  if (window.scrollY < 2) {
    avisar();
    return;
  }
  const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let hecho = false;
  const una = () => {
    if (hecho) return;
    hecho = true;
    window.removeEventListener("scrollend", una);
    /* Si el desplazamiento no alcanzó a llegar arriba, se termina de un salto
       para que el menú no se abra a media página. */
    if (window.scrollY > 2) window.scrollTo({ top: 0, behavior: "auto" });
    avisar();
  };
  window.addEventListener("scrollend", una);
  /* Por si el navegador no avisa cuando termina de desplazarse. */
  window.setTimeout(una, quieto ? 50 : 1200);
  window.scrollTo({ top: 0, behavior: quieto ? "auto" : "smooth" });
}

export default function BotonMenu({ grupo, className }: { grupo: string; className: string }) {
  return (
    <button type="button" className={`${className} inline-flex cursor-pointer items-center gap-1 text-left`} onClick={() => abrirMenu(grupo)}>
      {grupo}
      <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
        <path d="M12 10.828l-4.95 4.95-1.414-1.414L12 8l6.364 6.364-1.414 1.414z" />
      </svg>
    </button>
  );
}
