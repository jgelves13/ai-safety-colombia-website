import { NextResponse } from "next/server";
import { DIFICULTADES, VOLVER } from "@/lib/seminarios-opinion";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* Encuesta anónima: no se guarda nombre, correo ni IP. La IP solo se usa en
   memoria para el límite de envíos. */
const TABLA = "seminar_dropout_feedback";
const SEMINARIOS = ["tecnico", "futuro"];

const VENTANA_MS = 10 * 60 * 1000;
const TOPE = 20;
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

export async function POST(req: Request) {
  if (!pasaElLimite(ipDeLaPeticion(req)))
    return NextResponse.json({ error: "demasiadas" }, { status: 429 });

  let crudo: Record<string, unknown>;
  try {
    crudo = await req.json();
  } catch {
    return NextResponse.json({ error: "json" }, { status: 400 });
  }

  if (texto(crudo.website, 100)) return NextResponse.json({ ok: true });

  const seminario = texto(crudo.seminario, 20);
  const validas = new Set<string>(DIFICULTADES.map((o) => o.id));
  const dificultades = Array.isArray(crudo.dificultades)
    ? [...new Set(crudo.dificultades.filter((d): d is string => typeof d === "string" && validas.has(d)))]
    : [];
  const otra = dificultades.includes("otro") ? texto(crudo.otra, 500) : "";
  const volver = texto(crudo.volver, 20);

  const faltas: string[] = [];
  if (!SEMINARIOS.includes(seminario)) faltas.push("seminario");
  if (!dificultades.length) faltas.push("dificultades");
  if (!VOLVER.some((o) => o.id === volver)) faltas.push("volver");
  if (faltas.length) return NextResponse.json({ error: "faltan", faltas }, { status: 400 });

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error("[seminarios/opinion] faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY");
    return NextResponse.json({ error: "guardar" }, { status: 502 });
  }
  try {
    const res = await fetch(`${url}/rest/v1/${TABLA}`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        seminar: seminario,
        difficulties: dificultades,
        difficulty_other: otra || null,
        change: texto(crudo.cambiar, 2000) || null,
        liked: texto(crudo.gusto, 2000) || null,
        come_back: volver,
        note: texto(crudo.nota, 2000) || null,
      }),
    });
    if (res.ok) return NextResponse.json({ ok: true });
    console.error("[seminarios/opinion] Supabase respondió", res.status, await res.text());
  } catch (err) {
    console.error("[seminarios/opinion] falló el insert", err);
  }
  return NextResponse.json({ error: "guardar" }, { status: 502 });
}
