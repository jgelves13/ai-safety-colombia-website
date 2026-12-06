import { NextResponse } from "next/server";
import { verificarSeleccionada, type Seleccionada } from "@/lib/firma-seminario";
import { DATOS_SEMINARIO } from "@/lib/seminarios-confirmar";
import { estamparNombre } from "@/lib/certificado-seminario";
import {
  HORAS,
  INTERES,
  PLAN_MAX_BYTES,
  PLAN_TIPOS,
  enlaceValido,
  extensionPlan,
} from "@/lib/seminarios-cierre";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CORREO_CONTACTO = "equipo@aisafetycolombia.org";
const REMITENTE = "AI Safety Colombia <equipo@aisafetycolombia.org>";
const TABLA = "seminar_closings";

/* Bucket privado: los archivos solo se ven con la llave de servicio o con un
   enlace firmado desde el panel de Supabase. */
const BUCKET = "planes-carrera";
/* Bucket privado con plantillas de certificado sin nombre, una por persona en
   <seminario>/<correo-en-slug>.pdf, más la fuente del nombre. Solo tienen
   plantilla quienes cumplieron la asistencia y aún no tenían certificado: al
   entregar el cierre se les estampa el nombre que escribieron y se les envía. */
const BUCKET_CERTIFICADOS = "certificados";
const FUENTE_CERTIFICADO = "_fuente/InterTight-700.ttf";
const REMITENTE_CERTIFICADO = "Jose Gelves <jose@aisafetycolombia.org>";
const RESPONDER_CERTIFICADO = "jose@aisafetycolombia.org";
const TIPO_POR_EXT = Object.fromEntries(Object.entries(PLAN_TIPOS).map(([t, e]) => [e, t]));

const VENTANA_MS = 10 * 60 * 1000;
const TOPE = 60;
const visitas = new Map<string, number[]>();

function pasaElLimite(ip: string): boolean {
  const ahora = Date.now();
  const previas = (visitas.get(ip) ?? []).filter((t) => ahora - t < VENTANA_MS);
  if (previas.length >= TOPE) {
    visitas.set(ip, previas);
    return false;
  }
  previas.push(ahora);
  visitas.set(ip, previas);
  if (visitas.size > 5000) visitas.clear();
  return true;
}

function ipDeLaPeticion(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "desconocida";
}

function texto(valor: unknown, tope: number): string {
  return typeof valor === "string" ? valor.trim().slice(0, tope) : "";
}

function entero(valor: unknown, min: number, max: number): number | null {
  const n = typeof valor === "string" && valor.trim() !== "" ? Number(valor) : valor;
  return typeof n === "number" && Number.isInteger(n) && n >= min && n <= max ? n : null;
}

function slugCorreo(correo: string): string {
  return correo.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

type Lectura = { estado: "ok"; datos: Uint8Array } | { estado: "no-esta" } | { estado: "error" };

/* Lee un archivo del bucket de certificados. Distingue "no existe" (la persona
   no tiene plantilla) de una falla de red o de Supabase. */
async function leerDeCertificados(ruta: string): Promise<Lectura> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return { estado: "error" };
  try {
    const res = await fetch(`${url}/storage/v1/object/${BUCKET_CERTIFICADOS}/${ruta}`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      cache: "no-store",
    });
    if (res.ok) return { estado: "ok", datos: new Uint8Array(await res.arrayBuffer()) };
    const cuerpo = await res.text();
    /* Storage responde 400 o 404 con "not_found" cuando el objeto no existe. */
    if (res.status === 404 || (res.status === 400 && /not.?found/i.test(cuerpo)))
      return { estado: "no-esta" };
    console.error("[seminarios/cierre] Storage respondió al leer", ruta, res.status, cuerpo);
    return { estado: "error" };
  } catch (err) {
    console.error("[seminarios/cierre] no se pudo leer", ruta, err);
    return { estado: "error" };
  }
}

/* Sube el plan al bucket y devuelve "storage:planes-carrera/<ruta>", que es lo
   que queda en plan_url. */
async function subirPlan(p: Seleccionada, archivo: File, ext: "pdf" | "docx"): Promise<string | null> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  const ruta = `${p.seminario}/${slugCorreo(p.correo)}-${Date.now()}.${ext}`;
  try {
    const res = await fetch(`${url}/storage/v1/object/${BUCKET}/${ruta}`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": TIPO_POR_EXT[ext],
        "x-upsert": "true",
      },
      body: Buffer.from(await archivo.arrayBuffer()),
    });
    if (res.ok) return `storage:${BUCKET}/${ruta}`;
    console.error("[seminarios/cierre] Storage respondió", res.status, await res.text());
    return null;
  } catch (err) {
    console.error("[seminarios/cierre] falló la subida", err);
    return null;
  }
}

type Entrega = Seleccionada & {
  certificado: string;
  plan: string;
  compartir: boolean;
  recomienda: number;
  facilitacion: number;
  horas: string;
  interes: string;
  mejor: string;
  mejorar: string;
  nota: string;
};

const ETIQUETA_HORAS = Object.fromEntries(HORAS.map((o) => [o.id, o.label]));
const ETIQUETA_INTERES = Object.fromEntries(INTERES.map((o) => [o.id, o.label]));

function resumen(e: Entrega): string[] {
  return [
    `Nombre en el certificado: ${e.certificado}`,
    `Plan de carrera: ${e.plan}`,
    `Se puede compartir: ${e.compartir ? "sí" : "no"}`,
    `Recomendaría el seminario (1 a 5): ${e.recomienda}`,
    `Facilitación (1 a 5): ${e.facilitacion}`,
    `Horas por semana: ${ETIQUETA_HORAS[e.horas] ?? e.horas}`,
    `Interés en seguridad de la IA: ${ETIQUETA_INTERES[e.interes] ?? e.interes}`,
    `Lo mejor: ${e.mejor}`,
    `Qué mejorar: ${e.mejorar}`,
    e.nota ? `Nota: ${e.nota}` : "",
  ];
}

async function guardar(e: Entrega): Promise<boolean> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error("[seminarios/cierre] faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY");
    return false;
  }

  /* Upsert por (seminar, email): quien vuelva a entrar para corregir el enlace
     del plan reemplaza su fila. */
  try {
    const res = await fetch(`${url}/rest/v1/${TABLA}?on_conflict=seminar,email`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal,resolution=merge-duplicates",
      },
      body: JSON.stringify({
        submitted_at: new Date().toISOString(),
        seminar: e.seminario,
        name: e.nombre,
        email: e.correo,
        certificate_name: e.certificado,
        plan_url: e.plan,
        share_plan: e.compartir,
        recommend: e.recomienda,
        facilitation: e.facilitacion,
        weekly_hours: e.horas,
        interest_change: e.interes,
        best: e.mejor,
        improve: e.mejorar,
        note: e.nota || null,
      }),
    });
    if (res.ok) return true;
    console.error("[seminarios/cierre] Supabase respondió", res.status, await res.text());
    return false;
  } catch (err) {
    console.error("[seminarios/cierre] falló el insert", err);
    return false;
  }
}

type Adjunto = { filename: string; content: string };

async function correo(
  para: string,
  asunto: string,
  cuerpo: string,
  adjuntos: Adjunto[] = [],
): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: REMITENTE,
        to: [para],
        reply_to: CORREO_CONTACTO,
        subject: asunto,
        text: cuerpo,
        ...(adjuntos.length ? { attachments: adjuntos } : {}),
      }),
    });
    if (!res.ok) console.error("[seminarios/cierre] Resend rechazó", res.status, await res.text());
  } catch (err) {
    console.error("[seminarios/cierre] no salió el correo", err);
  }
}

/* Si Supabase se cae, la entrega llega por correo y se repone a mano. */
async function avisarDeLaFalla(e: Entrega): Promise<void> {
  await correo(
    CORREO_CONTACTO,
    `[seminarios] NO SE GUARDÓ la entrega de cierre de ${e.nombre}`,
    [
      `${e.nombre} <${e.correo}> entregó y Supabase rechazó la fila.`,
      `Seminario: ${DATOS_SEMINARIO[e.seminario].nombre}`,
      "",
      ...resumen(e),
    ]
      .filter((l) => l !== "")
      .join("\n"),
  );
}

function primerNombre(nombre: string): string {
  return nombre.trim().split(/\s+/)[0];
}

function escaparHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/* Envía por Resend y reintenta si responde 429. Devuelve si salió. */
async function enviarConReintento(mensaje: Record<string, unknown>): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  for (let intento = 1; intento <= 3; intento++) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify(mensaje),
      });
      if (res.ok) return true;
      const cuerpo = await res.text();
      if (res.status !== 429 || intento === 3) {
        console.error("[seminarios/cierre] Resend rechazó el certificado", res.status, cuerpo);
        return false;
      }
    } catch (err) {
      console.error("[seminarios/cierre] no salió el certificado", err);
      return false;
    }
    await new Promise((r) => setTimeout(r, 2000));
  }
  return false;
}

/* Si la persona tiene plantilla, le estampa el nombre que escribió en el
   formulario y le envía el mismo correo de certificado que recibieron los
   demás el 6 de diciembre. "sin-plantilla": no le corresponde por esta vía.
   "fallo": le corresponde pero algo falló y hay que enviarlo a mano. */
async function enviarCertificado(e: Entrega): Promise<"enviado" | "sin-plantilla" | "fallo"> {
  const plantilla = await leerDeCertificados(`${e.seminario}/${slugCorreo(e.correo)}.pdf`);
  if (plantilla.estado === "no-esta") return "sin-plantilla";
  if (plantilla.estado === "error") return "fallo";

  const fuente = await leerDeCertificados(FUENTE_CERTIFICADO);
  if (fuente.estado !== "ok") return "fallo";

  const nombreCertificado = e.certificado.replace(/\s+/g, " ").trim();
  let pdf: Uint8Array;
  try {
    pdf = await estamparNombre(plantilla.datos, fuente.datos, nombreCertificado);
  } catch (err) {
    console.error("[seminarios/cierre] no se pudo estampar el certificado", err);
    return "fallo";
  }

  const seminario = DATOS_SEMINARIO[e.seminario].nombre;
  const html = [
    `<div><p>Hola, ${escaparHtml(primerNombre(e.nombre))}:</p>`,
    `<p>Te adjuntamos tu certificado virtual del ${seminario}, a nombre de ${escaparHtml(nombreCertificado)}.</p>`,
    "<p>Gracias por acompañarnos estas semanas y por enviarnos tu plan de carrera y tus respuestas a la encuesta. Vamos a leerlas con cuidado para mejorar las próximas cohortes.</p>",
    "<p>Si quieres compartirlo en LinkedIn, puedes agregarlo en la sección Licencias y certificaciones, con AI Safety Colombia como entidad emisora.</p>",
    '<p>Saludos,<br>Jose Gelves<br>Director, AI Safety Colombia<br><a href="https://aisafetycolombia.org">aisafetycolombia.org</a></p></div>',
  ].join("");
  const archivo = `Certificado - ${nombreCertificado.replace(/[\\/:*?"<>|]/g, "")}.pdf`;

  const salio = await enviarConReintento({
    from: REMITENTE_CERTIFICADO,
    to: [e.correo],
    reply_to: RESPONDER_CERTIFICADO,
    subject: `Tu certificado del ${seminario}`,
    html,
    attachments: [{ filename: archivo, content: Buffer.from(pdf).toString("base64") }],
  });
  return salio ? "enviado" : "fallo";
}

/* Le avisa al equipo que a alguien le corresponde el certificado y no salió. */
async function avisarCertificadoPendiente(e: Entrega): Promise<void> {
  await correo(
    CORREO_CONTACTO,
    `[seminarios] Falta enviar a mano el certificado de ${e.nombre}`,
    [
      `${e.nombre} <${e.correo}> entregó el cierre y tiene plantilla de certificado, pero no se pudo estampar o enviar.`,
      `Seminario: ${DATOS_SEMINARIO[e.seminario].nombre}`,
      `Nombre en el certificado: ${e.certificado}`,
      `Plantilla: ${BUCKET_CERTIFICADOS}/${e.seminario}/${slugCorreo(e.correo)}.pdf`,
      "La entrega sí quedó guardada y la persona recibió el acuse.",
    ].join("\n"),
  );
}

/* Acuse en texto plano para quien no recibe el certificado en este envío. */
async function acusar(e: Entrega, certificadoPendiente: boolean): Promise<void> {
  const d = DATOS_SEMINARIO[e.seminario];
  const lineas = [
    `Hola, ${primerNombre(e.nombre)}:`,
    "",
    `Recibimos tu plan de carrera y tus respuestas a la encuesta del ${d.nombre}.`,
    "",
    certificadoPendiente
      ? `Tu certificado virtual saldrá a nombre de ${e.certificado} y te lo enviaremos por correo en los próximos días.`
      : "Gracias por tomarte el tiempo de responder.",
    "",
    "AI Safety Colombia",
  ];
  await correo(e.correo, "Recibimos tu plan de carrera y tu retroalimentación", lineas.join("\n"));
}

export async function POST(req: Request) {
  if (!pasaElLimite(ipDeLaPeticion(req)))
    return NextResponse.json({ error: "demasiadas" }, { status: 429 });

  /* Llega como multipart/form-data porque el plan puede venir como archivo. */
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "form" }, { status: 400 });
  }
  const crudo: Record<string, unknown> = {};
  for (const [k, v] of form.entries()) if (typeof v === "string") crudo[k] = v;
  const adjunto = form.get("archivo");
  const archivo = adjunto instanceof File && adjunto.size > 0 ? adjunto : null;

  const persona = verificarSeleccionada(texto(crudo.token, 2000));
  if (!persona) return NextResponse.json({ error: "enlace" }, { status: 403 });

  if (texto(crudo.website, 100)) return NextResponse.json({ ok: true });

  const ext = archivo ? extensionPlan(archivo.name) : null;
  const archivoValido = !!archivo && !!ext && archivo.size <= PLAN_MAX_BYTES;

  /* El enlace de octubre trae una fecha de cierre de la confirmación de cupo
     (hasta); aquí no aplica, así que no se mira. */
  const entrega: Entrega = {
    ...persona,
    certificado: texto(crudo.certificado, 160),
    plan: archivo ? "" : texto(crudo.plan, 1000),
    compartir: crudo.compartir === "si",
    recomienda: entero(crudo.recomienda, 1, 5) ?? -1,
    facilitacion: entero(crudo.facilitacion, 1, 5) ?? -1,
    horas: texto(crudo.horas, 20),
    interes: texto(crudo.interes, 20),
    mejor: texto(crudo.mejor, 2000),
    mejorar: texto(crudo.mejorar, 2000),
    nota: texto(crudo.nota, 2000),
  };

  const faltas: string[] = [];
  if (!entrega.certificado) faltas.push("certificado");
  if (archivo ? !archivoValido : !enlaceValido(entrega.plan)) faltas.push("plan");
  if (crudo.compartir !== "si" && crudo.compartir !== "no") faltas.push("compartir");
  if (entrega.recomienda < 0) faltas.push("recomienda");
  if (entrega.facilitacion < 0) faltas.push("facilitacion");
  if (!HORAS.some((o) => o.id === entrega.horas)) faltas.push("horas");
  if (!INTERES.some((o) => o.id === entrega.interes)) faltas.push("interes");
  if (!entrega.mejor) faltas.push("mejor");
  if (!entrega.mejorar) faltas.push("mejorar");
  if (faltas.length) return NextResponse.json({ error: "faltan", faltas }, { status: 400 });

  /* El archivo se sube solo cuando todo lo demás está bien, para no dejar
     archivos huérfanos en el bucket. */
  if (archivo && ext) {
    const subido = await subirPlan(entrega, archivo, ext);
    if (!subido) return NextResponse.json({ error: "guardar" }, { status: 502 });
    entrega.plan = subido;
  }

  if (!(await guardar(entrega))) {
    await avisarDeLaFalla(entrega);
    return NextResponse.json({ error: "guardar" }, { status: 502 });
  }

  /* Quien tiene plantilla recibe el certificado en lugar del acuse. */
  const certificado = await enviarCertificado(entrega);
  if (certificado !== "enviado") {
    await acusar(entrega, certificado === "fallo");
    if (certificado === "fallo") await avisarCertificadoPendiente(entrega);
  }
  return NextResponse.json({ ok: true });
}
