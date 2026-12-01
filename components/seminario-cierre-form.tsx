"use client";

import { useState } from "react";

import {
  COMPARTIR,
  HORAS,
  INTERES,
  PLAN_ACEPTA,
  PLAN_MAX_BYTES,
  PLANTILLA_PLAN,
  enlaceValido,
  extensionPlan,
} from "@/lib/seminarios-cierre";

/* Cierre del seminario: plan de carrera (one pager) y encuesta de
   retroalimentación. Las dos son requisito para el certificado, así que todo
   es obligatorio menos la nota final. La identidad viene firmada en el token. */

const INPUT =
  "text-body-sm w-full rounded-[var(--radius)] border border-aisc-line bg-white px-3.5 py-2.5 text-aisc-ink transition-colors placeholder:text-aisc-muted/60 focus:border-aisc-forest focus:outline-2 focus:outline-offset-[1px] focus:outline-aisc-forest/35";
const TITULO = "text-display-4 md:text-display-4-lg text-balance text-aisc-ink";
const AYUDA = "text-meta mt-2 block text-aisc-muted";
const ERROR = "text-meta mt-2 block text-aisc-coral";
const ENLACE = "text-aisc-forest underline transition-colors hover:text-aisc-coral";
const CASILLA =
  "text-body-sm flex cursor-pointer items-start gap-3 rounded-[var(--radius)] border border-aisc-line bg-white px-4 py-4 transition-colors hover:border-aisc-forest/45 has-checked:border-aisc-forest has-checked:bg-aisc-forest/6";
const PUNTO =
  "text-body-sm flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[var(--radius)] border border-aisc-line bg-white transition-colors hover:border-aisc-forest/45 has-checked:border-aisc-forest has-checked:bg-aisc-forest has-checked:text-aisc-cream";
const PARTE = "text-kicker text-aisc-muted";

type Estado = "listo" | "enviando" | "enviado" | "falla";

function Escala({
  nombre,
  desde,
  hasta,
  valor,
  onChange,
  izquierda,
  derecha,
}: {
  nombre: string;
  desde: number;
  hasta: number;
  valor: number | null;
  onChange: (n: number) => void;
  izquierda: string;
  derecha: string;
}) {
  const numeros = Array.from({ length: hasta - desde + 1 }, (_, i) => desde + i);
  return (
    <div className="mt-4">
      <div className="flex flex-wrap gap-1.5">
        {numeros.map((n) => (
          <label key={n} className={PUNTO} htmlFor={`${nombre}-${n}`}>
            <input
              id={`${nombre}-${n}`}
              type="radio"
              name={nombre}
              checked={valor === n}
              onChange={() => onChange(n)}
              className="sr-only"
            />
            {n}
          </label>
        ))}
      </div>
      <div className="text-meta mt-2 flex justify-between gap-4 text-aisc-muted">
        <span>
          {desde}: {izquierda}
        </span>
        <span>
          {hasta}: {derecha}
        </span>
      </div>
    </div>
  );
}

function Opciones<T extends string>({
  nombre,
  opciones,
  valor,
  onChange,
}: {
  nombre: string;
  opciones: readonly { id: T; label: string }[];
  valor: string;
  onChange: (id: T) => void;
}) {
  return (
    <div className="mt-4 space-y-2.5">
      {opciones.map((o) => (
        <label className={CASILLA} key={o.id} htmlFor={`${nombre}-${o.id}`}>
          <input
            id={`${nombre}-${o.id}`}
            type="radio"
            name={nombre}
            checked={valor === o.id}
            onChange={() => onChange(o.id)}
            className="mt-0.5 accent-aisc-forest"
          />
          <span>{o.label}</span>
        </label>
      ))}
    </div>
  );
}

export default function SeminarioCierreForm({ token, nombre }: { token: string; nombre: string }) {
  const [certificado, setCertificado] = useState(nombre);
  const [modo, setModo] = useState<"enlace" | "archivo">("enlace");
  const [plan, setPlan] = useState("");
  const [archivo, setArchivo] = useState<File | null>(null);
  const [compartir, setCompartir] = useState("");
  const [recomienda, setRecomienda] = useState<number | null>(null);
  const [facilitacion, setFacilitacion] = useState<number | null>(null);
  const [horas, setHoras] = useState("");
  const [interes, setInteres] = useState("");
  const [mejor, setMejor] = useState("");
  const [mejorar, setMejorar] = useState("");
  const [nota, setNota] = useState("");
  const [trampa, setTrampa] = useState("");
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [estado, setEstado] = useState<Estado>("listo");

  const tarjeta = "rounded-lg border border-aisc-ink bg-aisc-cream p-6 md:p-9 lg:p-11";

  function revisar(): boolean {
    const e: Record<string, string> = {};
    if (!certificado.trim()) e.certificado = "Escribe tu nombre como debe salir en el certificado.";
    if (modo === "enlace") {
      if (!plan.trim()) e.plan = "Pega el enlace a tu plan de carrera.";
      else if (!enlaceValido(plan)) e.plan = "Revisa el enlace: debe empezar por https://.";
    } else if (!archivo) e.plan = "Escoge el archivo de tu plan de carrera.";
    else if (!extensionPlan(archivo.name)) e.plan = "Sube un PDF o un Word (.docx).";
    else if (archivo.size > PLAN_MAX_BYTES) e.plan = "El archivo pesa más de 4 MB. Comprímelo o pega un enlace.";
    if (!compartir) e.compartir = "Dinos si podemos compartirlo.";
    if (recomienda === null) e.recomienda = "Escoge un número.";
    if (facilitacion === null) e.facilitacion = "Escoge un número.";
    if (!horas) e.horas = "Escoge una opción.";
    if (!interes) e.interes = "Escoge una opción.";
    if (!mejor.trim()) e.mejor = "Cuéntanos qué funcionó.";
    if (!mejorar.trim()) e.mejorar = "Cuéntanos qué mejorarías.";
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
      const datos = new FormData();
      const campos: Record<string, string> = {
        token,
        certificado,
        plan: modo === "enlace" ? plan : "",
        compartir: compartir === "si" ? "si" : "no",
        recomienda: String(recomienda),
        facilitacion: String(facilitacion),
        horas,
        interes,
        mejor,
        mejorar,
        nota,
        website: trampa,
      };
      for (const [k, v] of Object.entries(campos)) datos.append(k, v);
      if (modo === "archivo" && archivo) datos.append("archivo", archivo);
      const respuesta = await fetch("/api/seminarios/cierre", { method: "POST", body: datos });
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
        <h2 className={TITULO}>Listo. Cumpliste los requisitos del certificado.</h2>
        <p className="text-body-sm mt-4 text-aisc-ink">
          Recibimos tu plan de carrera y tus respuestas. Te llegó al correo una copia. Nos vemos en
          la ceremonia de cierre.
        </p>
        <p className="text-meta mt-7 text-aisc-muted">
          Si quieres cambiar algo, vuelve a abrir el enlace del correo: la última entrega reemplaza
          a la anterior.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} noValidate className={tarjeta}>
      {estado === "falla" ? (
        <p className="text-body-sm mb-8 rounded-[var(--radius)] border border-aisc-coral bg-white px-4 py-3 text-aisc-coral">
          No pudimos guardar tu entrega. Intenta de nuevo en un minuto. Si sigue fallando,
          escríbenos a equipo@aisafetycolombia.org.
        </p>
      ) : null}

      <p className="text-meta text-aisc-muted">
        Entregando como <span className="font-medium text-aisc-ink">{nombre}</span>
      </p>

      <div className="mt-8 space-y-10">
        <section id="campo-certificado">
          <h2 className={TITULO}>
            <label htmlFor="certificado">Tu nombre en el certificado</label>
          </h2>
          <span className={AYUDA}>Tal como quieres que aparezca, con tildes.</span>
          <input
            id="certificado"
            type="text"
            autoComplete="name"
            value={certificado}
            onChange={(e) => setCertificado(e.target.value)}
            maxLength={160}
            className={`${INPUT} mt-4 max-w-md`}
          />
          {errores.certificado ? <span className={ERROR}>{errores.certificado}</span> : null}
        </section>

        <div className="border-t border-aisc-line pt-10">
          <span className={PARTE}>1 de 2 · Plan de carrera</span>
        </div>

        <section id="campo-plan" className="-mt-4">
          <h2 className={TITULO}>
            <label htmlFor="plan">Tu plan de carrera</label>
          </h2>
          <span className={AYUDA}>
            Una página sobre lo que quieres hacer después del seminario. Si todavía no lo tienes,{" "}
            <a className={ENLACE} href={PLANTILLA_PLAN} target="_blank" rel="noopener noreferrer">
              usa esta plantilla
            </a>{" "}
            (se crea una copia tuya). Pega el enlace a tu documento o sube el archivo.
          </span>
          <div className="mt-4 flex flex-wrap gap-2">
            {(
              [
                ["enlace", "Pegar enlace"],
                ["archivo", "Subir archivo"],
              ] as const
            ).map(([id, label]) => (
              <label key={id} className={`${PUNTO} px-4`} htmlFor={`modo-${id}`}>
                <input
                  id={`modo-${id}`}
                  type="radio"
                  name="modo"
                  checked={modo === id}
                  onChange={() => setModo(id)}
                  className="sr-only"
                />
                {label}
              </label>
            ))}
          </div>
          {modo === "enlace" ? (
            <>
              <input
                id="plan"
                type="url"
                inputMode="url"
                placeholder="https://docs.google.com/document/d/…"
                value={plan}
                onChange={(e) => setPlan(e.target.value)}
                maxLength={1000}
                className={`${INPUT} mt-4`}
              />
              <span className={AYUDA}>
                Déjalo con acceso para que cualquier persona con el enlace pueda comentar.
              </span>
            </>
          ) : (
            <>
              <input
                id="plan"
                type="file"
                accept={PLAN_ACEPTA}
                onChange={(e) => setArchivo(e.target.files?.[0] ?? null)}
                className={`${INPUT} mt-4 file:mr-3 file:rounded-full file:border-0 file:bg-aisc-forest file:px-4 file:py-1.5 file:text-aisc-cream`}
              />
              <span className={AYUDA}>PDF o Word (.docx), hasta 4 MB.</span>
            </>
          )}
          {errores.plan ? <span className={ERROR}>{errores.plan}</span> : null}
        </section>

        <section id="campo-compartir">
          <h2 className={TITULO}>¿Podemos compartir tu plan?</h2>
          <span className={AYUDA}>
            Con mentores y organizaciones que te puedan ayudar a cumplirlo. No cambia nada del
            certificado.
          </span>
          <Opciones nombre="compartir" opciones={COMPARTIR} valor={compartir} onChange={setCompartir} />
          {errores.compartir ? <span className={ERROR}>{errores.compartir}</span> : null}
        </section>

        <div className="border-t border-aisc-line pt-10">
          <span className={PARTE}>2 de 2 · Encuesta</span>
          <p className={AYUDA}>
            Toda la retroalimentación, buena o mala, nos sirve y nos ayuda a ofrecer mejores
            programas en próximas ocasiones. Te pedimos total sinceridad: lo que respondas no
            afecta en nada tu certificado ni tu participación en futuros programas.
          </p>
        </div>

        <section id="campo-recomienda" className="-mt-4">
          <h2 className={TITULO}>¿Qué tan probable es que recomiendes el seminario?</h2>
          <Escala
            nombre="recomienda"
            desde={0}
            hasta={10}
            valor={recomienda}
            onChange={setRecomienda}
            izquierda="nada probable"
            derecha="muy probable"
          />
          {errores.recomienda ? <span className={ERROR}>{errores.recomienda}</span> : null}
        </section>

        <section id="campo-facilitacion">
          <h2 className={TITULO}>¿Cómo calificas la facilitación de tu cohorte?</h2>
          <Escala
            nombre="facilitacion"
            desde={1}
            hasta={5}
            valor={facilitacion}
            onChange={setFacilitacion}
            izquierda="muy mala"
            derecha="excelente"
          />
          {errores.facilitacion ? <span className={ERROR}>{errores.facilitacion}</span> : null}
        </section>

        <section id="campo-horas">
          <h2 className={TITULO}>¿Cuántas horas por semana le dedicaste, con las sesiones?</h2>
          <Opciones nombre="horas" opciones={HORAS} valor={horas} onChange={setHoras} />
          {errores.horas ? <span className={ERROR}>{errores.horas}</span> : null}
        </section>

        <section id="campo-interes">
          <h2 className={TITULO}>
            ¿Cómo cambió tu interés en trabajar en seguridad de la IA?
          </h2>
          <Opciones nombre="interes" opciones={INTERES} valor={interes} onChange={setInteres} />
          {errores.interes ? <span className={ERROR}>{errores.interes}</span> : null}
        </section>

        <section id="campo-mejor">
          <h2 className={TITULO}>
            <label htmlFor="mejor">¿Qué fue lo que mejor funcionó?</label>
          </h2>
          <textarea
            id="mejor"
            rows={4}
            value={mejor}
            onChange={(e) => setMejor(e.target.value)}
            maxLength={2000}
            className={`${INPUT} mt-4`}
          />
          {errores.mejor ? <span className={ERROR}>{errores.mejor}</span> : null}
        </section>

        <section id="campo-mejorar">
          <h2 className={TITULO}>
            <label htmlFor="mejorar">¿Qué mejorarías para la próxima edición?</label>
          </h2>
          <textarea
            id="mejorar"
            rows={4}
            value={mejorar}
            onChange={(e) => setMejorar(e.target.value)}
            maxLength={2000}
            className={`${INPUT} mt-4`}
          />
          {errores.mejorar ? <span className={ERROR}>{errores.mejorar}</span> : null}
        </section>

        <section>
          <h2 className={TITULO}>
            <label htmlFor="nota">¿Algo más?</label>
          </h2>
          <span className={AYUDA}>Opcional.</span>
          <textarea
            id="nota"
            rows={3}
            value={nota}
            onChange={(e) => setNota(e.target.value)}
            maxLength={2000}
            className={`${INPUT} mt-4`}
          />
          <p className="text-meta mt-4 text-aisc-muted">
            Lo que nos cuentes solo lo ven quienes organizan los seminarios. Así tratamos tus datos:{" "}
            <a className={ENLACE} href="/privacidad" target="_blank" rel="noopener noreferrer">
              política de tratamiento de datos
            </a>
            .
          </p>
        </section>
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
        {estado === "enviando" ? "Enviando…" : "Entregar"}
      </button>
    </form>
  );
}
