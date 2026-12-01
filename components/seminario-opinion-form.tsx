"use client";

import { useState } from "react";

import { DIFICULTADES, VOLVER } from "@/lib/seminarios-opinion";

/* Encuesta anónima para quienes no alcanzaron la asistencia del certificado.
   No pide nombre ni correo: el enlace es el mismo para todo el seminario. */

const INPUT =
  "text-body-sm w-full rounded-[var(--radius)] border border-aisc-line bg-white px-3.5 py-2.5 text-aisc-ink transition-colors placeholder:text-aisc-muted/60 focus:border-aisc-forest focus:outline-2 focus:outline-offset-[1px] focus:outline-aisc-forest/35";
const TITULO = "text-display-4 md:text-display-4-lg text-balance text-aisc-ink";
const AYUDA = "text-meta mt-2 block text-aisc-muted";
const ERROR = "text-meta mt-2 block text-aisc-coral";
const CASILLA =
  "text-body-sm flex cursor-pointer items-start gap-3 rounded-[var(--radius)] border border-aisc-line bg-white px-4 py-4 transition-colors hover:border-aisc-forest/45 has-checked:border-aisc-forest has-checked:bg-aisc-forest/6";

type Estado = "listo" | "enviando" | "enviado" | "falla";

function Abierta({
  id,
  titulo,
  valor,
  onChange,
}: {
  id: string;
  titulo: string;
  valor: string;
  onChange: (v: string) => void;
}) {
  return (
    <section>
      <h2 className={TITULO}>
        <label htmlFor={id}>{titulo}</label>
      </h2>
      <span className={AYUDA}>Opcional.</span>
      <textarea
        id={id}
        rows={4}
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        maxLength={2000}
        className={`${INPUT} mt-4`}
      />
    </section>
  );
}

export default function SeminarioOpinionForm({ seminario }: { seminario: "tecnico" | "futuro" }) {
  const [dificultades, setDificultades] = useState<string[]>([]);
  const [otra, setOtra] = useState("");
  const [cambiar, setCambiar] = useState("");
  const [gusto, setGusto] = useState("");
  const [volver, setVolver] = useState("");
  const [nota, setNota] = useState("");
  const [trampa, setTrampa] = useState("");
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [estado, setEstado] = useState<Estado>("listo");

  const tarjeta = "rounded-lg border border-aisc-ink bg-aisc-cream p-6 md:p-9 lg:p-11";

  function alternar(id: string) {
    setDificultades((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
  }

  function revisar(): boolean {
    const e: Record<string, string> = {};
    if (!dificultades.length) e.dificultades = "Escoge al menos una opción.";
    if (!volver) e.volver = "Escoge una opción.";
    setErrores(e);
    const primero = Object.keys(e)[0];
    if (primero)
      document.getElementById(`campo-${primero}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    return !primero;
  }

  async function enviar(evento: React.FormEvent) {
    evento.preventDefault();
    if (estado === "enviando") return;
    if (!revisar()) return;
    setEstado("enviando");
    try {
      const respuesta = await fetch("/api/seminarios/opinion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ seminario, dificultades, otra, cambiar, gusto, volver, nota, website: trampa }),
      });
      if (!respuesta.ok) throw new Error(String(respuesta.status));
      setEstado("enviado");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setEstado("falla");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  if (estado === "enviado") {
    return (
      <div className={tarjeta}>
        <h2 className={TITULO}>Gracias por contarnos.</h2>
        <p className="text-body-sm mt-4 text-aisc-ink">
          Leemos cada respuesta y la usamos para diseñar las próximas cohortes. Si más adelante
          quieres volver, las puertas siguen abiertas.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} noValidate className={tarjeta}>
      {estado === "falla" ? (
        <p className="text-body-sm mb-8 rounded-[var(--radius)] border border-aisc-coral bg-white px-4 py-3 text-aisc-coral">
          No pudimos guardar tus respuestas. Intenta de nuevo en un minuto. Si sigue fallando,
          escríbenos a equipo@aisafetycolombia.org.
        </p>
      ) : null}

      <p className="text-body-sm rounded-[var(--radius)] border border-aisc-line bg-white px-4 py-3 text-aisc-ink">
        Esta encuesta es anónima: no te pedimos nombre ni correo y no hay forma de saber quién
        respondió. Puedes ser todo lo sincero que quieras; eso es justo lo que más nos ayuda.
      </p>

      <div className="mt-10 space-y-10">
        <section id="campo-dificultades">
          <h2 className={TITULO}>¿Qué te dificultó seguir asistiendo?</h2>
          <span className={AYUDA}>Escoge todas las que apliquen.</span>
          <div className="mt-4 space-y-2.5">
            {DIFICULTADES.map((o) => (
              <label className={CASILLA} key={o.id} htmlFor={`dificultad-${o.id}`}>
                <input
                  id={`dificultad-${o.id}`}
                  type="checkbox"
                  checked={dificultades.includes(o.id)}
                  onChange={() => alternar(o.id)}
                  className="mt-0.5 accent-aisc-forest"
                />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
          {dificultades.includes("otro") ? (
            <input
              type="text"
              aria-label="Cuál otra"
              placeholder="Cuéntanos cuál"
              value={otra}
              onChange={(e) => setOtra(e.target.value)}
              maxLength={500}
              className={`${INPUT} mt-3`}
            />
          ) : null}
          {errores.dificultades ? <span className={ERROR}>{errores.dificultades}</span> : null}
        </section>

        <Abierta
          id="cambiar"
          titulo="¿Qué cambiarías para que el seminario te funcionara mejor?"
          valor={cambiar}
          onChange={setCambiar}
        />

        <Abierta
          id="gusto"
          titulo="¿Qué te gustó de las sesiones a las que asististe?"
          valor={gusto}
          onChange={setGusto}
        />

        <section id="campo-volver">
          <h2 className={TITULO}>
            ¿Te gustaría participar en una próxima cohorte u otro programa de AI Safety Colombia?
          </h2>
          <div className="mt-4 space-y-2.5">
            {VOLVER.map((o) => (
              <label className={CASILLA} key={o.id} htmlFor={`volver-${o.id}`}>
                <input
                  id={`volver-${o.id}`}
                  type="radio"
                  name="volver"
                  checked={volver === o.id}
                  onChange={() => setVolver(o.id)}
                  className="mt-0.5 accent-aisc-forest"
                />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
          {errores.volver ? <span className={ERROR}>{errores.volver}</span> : null}
        </section>

        <Abierta id="nota" titulo="¿Algo más que quieras contarnos?" valor={nota} onChange={setNota} />
      </div>

      {/* Trampa para bots: un campo que ninguna persona ve ni llena. */}
      <div aria-hidden className="hidden">
        <label htmlFor="website">No llenar</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={trampa}
          onChange={(e) => setTrampa(e.target.value)}
        />
      </div>

      <button
        type="submit"
        disabled={estado === "enviando"}
        className="text-body-sm mt-10 inline-flex min-h-11 items-center rounded-full bg-aisc-coral px-7 font-medium text-aisc-cream transition-colors hover:bg-aisc-coral/85 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {estado === "enviando" ? "Enviando…" : "Enviar"}
      </button>
    </form>
  );
}
