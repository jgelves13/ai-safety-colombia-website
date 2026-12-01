import { NextResponse } from "next/server";
import { verificarSeleccionada, type Seleccionada } from "@/lib/firma-seminario";
import { DATOS_SEMINARIO } from "@/lib/seminarios-confirmar";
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
/* Bucket privado con los certificados virtuales, uno por persona en
   <seminario>/<correo-en-slug>.pdf. Si no está, el acuse sale sin adjunto. */
const BUCKET_CERTIFICADOS = "certificados";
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

function normalizar(nombre: string): string {
  return nombre.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/\s+/g, " ").trim();
}

/* Devuelve el PDF del certificado en base64, o null si no está. */
async function certificado(p: Seleccionada): Promise<string | null> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  try {
    const res = await fetch(
      `${url}/storage/v1/object/${BUCKET_CERTIFICADOS}/${p.seminario}/${slugCorreo(p.correo)}.pdf`,
      { headers: { apikey: key, Authorization: `Bearer ${key}` } },
    );
    if (!res.ok) return null;
    return Buffer.from(await res.arrayBuffer()).toString("base64");
  } catch (err) {
    console.error("[seminarios/cierre] no se pudo leer el certificado", err);
    return null;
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
    `Recomendaría el seminario (0 a 10): ${e.recomienda}`,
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

async function acusar(e: Entrega): Promise<void> {
  const d = DATOS_SEMINARIO[e.seminario];
  /* El PDF ya está hecho con el nombre de la lista; si la persona pidió otro
     nombre, no se adjunta y se le avisa que llega corregido. */
  const mismoNombre = normalizar(e.certificado) === normalizar(e.nombre);
  const pdf = mismoNombre ? await certificado(e) : null;
  const lineaCertificado = pdf
    ? "Te adjuntamos tu certificado virtual. Si asististe presencialmente, también lo recibirás en físico en la ceremonia de cierre."
    : `Con esto cumples los requisitos del certificado, que saldrá a nombre de ${e.certificado}. Te lo enviaremos en versión virtual y, si asististe presencialmente, también lo recibirás en físico en la ceremonia de cierre.`;
  const saludo = `Hola, ${e.nombre.trim().split(/\s+/)[0]}:`;
  const recibido = `Recibimos tu plan de carrera y tus respuestas a la encuesta del ${d.nombre}.`;
  await correo(
    e.correo,
    "Recibimos tu plan de carrera y tu retroalimentación",
    [saludo, "", recibido, "", lineaCertificado, "", "AI Safety Colombia"].join("\n"),
    pdf ? [{ filename: `Certificado - ${e.nombre}.pdf`, content: pdf }] : [],
  );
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
    recomienda: entero(crudo.recomienda, 0, 10) ?? -1,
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

  await acusar(entrega);
  return NextResponse.json({ ok: true });
}
