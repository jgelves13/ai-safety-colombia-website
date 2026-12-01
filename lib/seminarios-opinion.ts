/* Encuesta anónima para quienes quedaron seleccionados en los seminarios de
   octubre de 2026 y no alcanzaron la asistencia del certificado. El enlace es
   el mismo para todas las personas de un seminario (?s=tecnico o ?s=futuro) y
   no guarda nombre, correo ni IP. Este módulo lo importa el navegador. */

export const DIFICULTADES = [
  { id: "horario", label: "El horario o el día de las sesiones" },
  { id: "lecturas", label: "La carga de lecturas o tareas" },
  { id: "modalidad", label: "La modalidad (presencial o virtual)" },
  { id: "compromisos", label: "Trabajo, estudio u otros compromisos que aparecieron" },
  { id: "contenido", label: "El contenido no era lo que esperaba" },
  { id: "nivel", label: "El nivel era muy técnico o muy básico para mí" },
  { id: "personales", label: "Problemas de salud o personales" },
  { id: "otro", label: "Otro" },
] as const;

export const VOLVER = [
  { id: "si", label: "Sí" },
  { id: "tal-vez", label: "Tal vez" },
  { id: "no", label: "No por ahora" },
] as const;
