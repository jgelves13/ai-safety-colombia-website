import { NextResponse } from "next/server";
import { verificarSeleccionada, type Seleccionada } from "@/lib/firma-seminario";
import { DATOS_SEMINARIO } from "@/lib/seminarios-confirmar";
import { HORAS, INTERES, enlaceValido } from "@/lib/seminarios-cierre";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CORREO_CONTACTO = "equipo@aisafetycolombia.org";
const REMITENTE = "AI Safety Colombia <equipo@aisafetycolombia.org>";
const TABLA = "seminar_closings";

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
  return typeof valor === "number" && Number.isInteger(valor) && valor >= min && valor <= max
    ? valor
    : null;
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

async function correo(para: string, asunto: string, cuerpo: string): Promise<void> {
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
  await correo(
    e.correo,
    "Recibimos tu plan de carrera y tu retroalimentación",
    [
      `Hola, ${e.nombre.trim().split(/\s+/)[0]}:`,
      "",
      `Recibimos tu plan de carrera y tus respuestas a la encuesta del ${d.nombre}. Con esto cumples los requisitos del certificado, que saldrá a nombre de ${e.certificado}.`,
      "",
      `Tu plan: ${e.plan}`,
      "",
      "Si necesitas cambiar algo, vuelve a abrir el enlace del correo: la última entrega reemplaza a la anterior.",
      "",
      "AI Safety Colombia",
    ].join("\n"),
  );
}

export async function POST(req: Request) {
  if (!pasaElLimite(ipDeLaPeticion(req)))
    return NextResponse.json({ error: "demasiadas" }, { status: 429 });

  let crudo: Record<string, unknown>;
  try {
    crudo = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "json" }, { status: 400 });
  }

  const persona = verificarSeleccionada(texto(crudo.token, 2000));
  if (!persona) return NextResponse.json({ error: "enlace" }, { status: 403 });

  if (texto(crudo.website, 100)) return NextResponse.json({ ok: true });

  /* El enlace de octubre trae una fecha de cierre de la confirmación de cupo
     (hasta); aquí no aplica, así que no se mira. */
  const entrega: Entrega = {
    ...persona,
    certificado: texto(crudo.certificado, 160),
    plan: texto(crudo.plan, 1000),
    compartir: crudo.compartir === true,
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
  if (!enlaceValido(entrega.plan)) faltas.push("plan");
  if (typeof crudo.compartir !== "boolean") faltas.push("compartir");
  if (entrega.recomienda < 0) faltas.push("recomienda");
  if (entrega.facilitacion < 0) faltas.push("facilitacion");
  if (!HORAS.some((o) => o.id === entrega.horas)) faltas.push("horas");
  if (!INTERES.some((o) => o.id === entrega.interes)) faltas.push("interes");
  if (!entrega.mejor) faltas.push("mejor");
  if (!entrega.mejorar) faltas.push("mejorar");
  if (faltas.length) return NextResponse.json({ error: "faltan", faltas }, { status: 400 });

  if (!(await guardar(entrega))) {
    await avisarDeLaFalla(entrega);
    return NextResponse.json({ error: "guardar" }, { status: 502 });
  }

  await acusar(entrega);
  return NextResponse.json({ ok: true });
}
