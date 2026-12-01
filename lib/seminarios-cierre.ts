/* El cierre de los seminarios de octubre de 2026: la entrega del plan de
   carrera y la encuesta de retroalimentación. Las dos son requisito para el
   certificado, así que van en un solo formulario y se guardan en una sola fila:
   quien tiene fila en seminar_closings cumplió con las dos.

   Se llega con el mismo token firmado del correo de aceptación
   (lib/firma-seminario.ts), que trae nombre, correo y seminario. Este módulo
   lo importa el navegador: nada secreto acá. */

/** Hasta cuándo pedimos la entrega para tener el certificado en la ceremonia. */
export const PLAZO_CIERRE = "el jueves 3 de diciembre a las 11:59 p. m.";

export const PLANTILLA_PLAN =
  "https://docs.google.com/document/d/1bHkyW6QDQuYDAJLEnop5PMe7FX_I31U8VwAjb3jTraE/copy";

export const COMPARTIR = [
  { id: "si", label: "Sí, pueden compartirlo." },
  { id: "no", label: "No, prefiero que no." },
] as const;

export const HORAS = [
  { id: "menos-2", label: "Menos de 2 horas" },
  { id: "2-3", label: "Entre 2 y 3 horas" },
  { id: "3-5", label: "Entre 3 y 5 horas" },
  { id: "mas-5", label: "Más de 5 horas" },
] as const;

export const INTERES = [
  { id: "bajo", label: "Bajó" },
  { id: "igual", label: "Siguió igual" },
  { id: "subio-poco", label: "Subió un poco" },
  { id: "subio-mucho", label: "Subió mucho" },
] as const;

/** Un enlace http(s) con algo de cuerpo. */
export function enlaceValido(valor: string): boolean {
  try {
    const u = new URL(valor.trim());
    return (u.protocol === "https:" || u.protocol === "http:") && u.hostname.includes(".");
  } catch {
    return false;
  }
}

/* El plan también se puede subir como archivo. Vercel corta los cuerpos de más
   de 4,5 MB, así que el tope queda en 4 MB. */
export const PLAN_MAX_BYTES = 4 * 1024 * 1024;
export const PLAN_TIPOS: Record<string, string> = {
  "application/pdf": "pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
};
export const PLAN_ACEPTA = ".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

/* Por la extensión y no por el tipo: algunos navegadores mandan los .docx sin
   tipo. Devuelve "pdf", "docx" o null. */
export function extensionPlan(nombre: string): "pdf" | "docx" | null {
  const ext = nombre.toLowerCase().split(".").pop();
  return ext === "pdf" || ext === "docx" ? ext : null;
}
