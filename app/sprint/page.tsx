import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { FondoBinario } from "@/components/defacc-page";
import { CTA_LINK, CTA_LINK_PRIMARY, PAGE_SHELL } from "@/components/ui";
import {
  APART_FELLOWSHIP_URL,
  APART_SPRINT_URL,
  CIERRE_TEXTO,
  GRUPO_COMUNIDAD,
} from "./datos";
import { alternativas } from "@/lib/idiomas";
import { orderSprintMentors } from "@/lib/sprint-mentor-order.mjs";
import PestanasEvento from "@/components/pestanas-evento";
import { ListaConBuscador } from "@/components/defacc-proyectos-cliente";
import { EVENTOS, tarjetasDe } from "@/lib/hackatones-pasados";

export const metadata: Metadata = {
  title: "AI Incident Response Sprint",
  description:
    "Del 11 al 13 de septiembre de 2026. Apart Research y CeSIA convocan el sprint sobre respuesta a incidentes de IA. Las aplicaciones al hub de Bogotá ya cerraron; aún puedes participar en línea con Apart y unirte al grupo de WhatsApp.",
  alternates: { canonical: "/sprint", languages: alternativas("/sprint") },
};

const ENLACE =
  "text-aisc-forest underline underline-offset-[3px] transition-colors hover:text-aisc-forest-deep";

/* Los tres datos que alguien busca antes de leer nada más. Una cifra grande y
   una línea de apoyo, sin más: es lo que hace que se lean de un vistazo. */
const DATOS = [
  {
    valor: "11 al 13 de septiembre",
    nota: "Un fin de semana, de viernes en la tarde a domingo en la noche",
  },
  {
    valor: "Bogotá y en línea",
    nota: "Hub presencial en el Chicó, Bogotá",
  },
  {
    valor: "USD 2.000 en premios",
    nota: "Cinco ganadores a nivel global, que Apart escoge entre todo el sprint",
  },
];

/* Los cinco tracks son de Apart. La descripción resume lo que su convocatoria
   pide como entregable, no lo que a nosotros nos parece interesante. */
const TRACKS = [
  {
    id: "contencion",
    titulo: "Estándares de contención",
    body: "Escribir el mínimo con el que se debería correr una evaluación en caja de arena. Entra acá quien pueda proponer una matriz de control por fase de ataque, o empaquetar mitigaciones de forma que un tercero verifique que se cumplen.",
  },
  {
    id: "analisis",
    titulo: "Análisis del incidente",
    body: "Reconstruir qué pasó y en qué punto falló el monitoreo. Se buscan preguntas que alguien pueda resolver, revisiones que se puedan correr mañana y explicaciones causales que predigan algo.",
  },
  {
    id: "regulacion",
    titulo: "Respuesta regulatoria",
    body: "Redactar peticiones de información que un regulador pueda usar casi sin editar, poner a prueba los sistemas de reporte que ya existen y señalar los vacíos legales que dejan.",
  },
  {
    id: "comunicacion",
    titulo: "Estrategia de comunicación",
    body: "Auditar cómo cubrieron el incidente los medios y armar el kit con el que se comunica el siguiente. Acá pesa el anclaje en el registro de lo que de verdad ocurrió.",
  },
  {
    id: "abierto",
    titulo: "Track abierto",
    body: "Cualquier otro ángulo del mismo problema. La condición es la de siempre: un artefacto que alguien pueda usar y una frase honesta sobre hasta dónde llega lo que demuestra.",
  },
];

/* Los tres grupos de Bogotá que abren el hub con nosotros. La misma lista
   alimenta la tira que va debajo del hero y las tarjetas de «¿Quién está
   detrás?». */
const COORGANIZAN = [
  {
    name: "Young AI Leaders Bogotá",
    body: "Capítulo en Bogotá de la red Young AI Leaders, conectada a la plataforma AI for Good de la Unión Internacional de Telecomunicaciones. Reúne a quienes construyen e investigan IA en la región.",
    logo: "/aisc/aliados/yail-v2.png",
    clase: "max-h-[60px] max-w-[110px]",
    ancho: 292,
    alto: 240,
    href: "https://www.youngaileadershub.org/",
  },
  {
    name: "Semillero de Modelos Generativos UNAL",
    body: "Grupo de investigación estudiantil de la Universidad Nacional. Trabaja en aprendizaje profundo, modelos de difusión y procesamiento de lenguaje natural, con veintidós repositorios públicos.",
    logo: "/aisc/aliados/simg-unal.png",
    clase: "max-h-[44px] max-w-[128px]",
    ancho: 240,
    alto: 240,
    href: "https://wsimg-un.vercel.app/",
  },
  {
    name: "IEEE Computer Society Uniandes",
    body: "Capítulo estudiantil del IEEE en la Universidad de los Andes. Hace talleres técnicos, TechTalks y el congreso CONECS, y trabaja en inteligencia artificial, ciberseguridad y desarrollo de software.",
    logo: "/aisc/aliados/ieee-cs-uniandes.png",
    clase: "max-h-[44px] max-w-[128px]",
    ancho: 560,
    alto: 167,
    href: "https://www.instagram.com/csuniandes/",
  },
];

/* Quién convoca el sprint y quién pone la plata del hub. Los logos viven en
   public/aisc/aliados/. */
const GRUPOS = [
  {
    rotulo: "Organizan el sprint",
    orgs: [
      {
        name: "Apart Research",
        body: "Laboratorio de investigación en seguridad de la IA. Convoca el sprint, define los cinco frentes, pone los premios y publica los reportes.",
        logo: "/aisc/aliados/apart.png",
        href: "https://apartresearch.com",
      },
      {
        name: "CeSIA",
        body: "Centro francés para la seguridad de la IA. Coorganiza el sprint y lleva a reguladores europeos el material que sale de él.",
        logo: "/aisc/aliados/cesia.svg",
        href: "https://www.securite-ia.fr",
      },
    ],
  },
  {
    rotulo: "Coorganizan el hub en Bogotá",
    orgs: COORGANIZAN,
  },
  {
    rotulo: "Financian el hub en Bogotá",
    orgs: [
      {
        name: "Apart Research",
        body: "Además de convocar el sprint, apoya a los grupos que abren un hub presencial durante el fin de semana.",
        logo: "/aisc/aliados/apart.png",
        href: "https://apartresearch.com",
      },
      {
        name: "BlueDot Impact",
        body: "Sus cursos gratuitos son la entrada estándar al campo. Con Rapid Grants financian trabajo concreto: USD 1,4 millones otorgados en total y decisiones en solo tres días en promedio.",
        logo: "/aisc/aliados/bluedot.png",
        href: "https://bluedot.org/grants/rapid",
      },
      {
        name: "Pathfinder Fellowship",
        body: "Beca de Kairos para quienes construyen comunidades de seguridad de la IA. Aporta mentoría y financiación para sus actividades.",
        logo: "/aisc/aliados/pathfinder.png",
        href: "https://pathfinder.kairos-project.org",
      },
    ],
  },
];

/* Lo que ponemos nosotros. Cada línea es una cosa que el sitio se compromete a
   dar; lo que aún no está cerrado se dice que no está cerrado. */
const HUB = [
  {
    titulo: "Alimentación",
    body: "Cubrimos las comidas del fin de semana, para que los equipos no tengan que salir de la sala a resolverlo.",
  },
  {
    titulo: "Apoyo para cómputo",
    body: "Hasta USD 50 por equipo para cómputo, APIs o servicios que use el proyecto. El equipo paga y el hub reembolsa contra recibos, una vez el entregable esté subido a Apart.",
  },
  {
    titulo: "Mentoría en sala",
    body: "Gente que trabaja en respuesta a incidentes, en seguridad ofensiva y en regulación pasa por el hub durante el fin de semana.",
  },
  {
    titulo: "Sala y conectividad",
    body: "Espacio de trabajo durante todo el fin de semana, con mesas para equipos y con dónde conectarse.",
  },
  {
    titulo: "Con quién armar equipo",
    body: "El viernes en la noche se arman los equipos en la sala. Mucha gente llega sola y sale con equipo.",
  },
  {
    titulo: "Cupos limitados",
    body: "El hub tiene aforo, así que hay proceso de selección. Se aplica por el formulario y avisamos por correo.",
  },
];

/* Premios de Apart, tal como los publica su convocatoria. */
const PREMIOS = [
  { puesto: "Primer puesto", monto: "1.000" },
  { puesto: "Segundo puesto", monto: "500" },
  { puesto: "Tercer puesto", monto: "300" },
  { puesto: "Cuarto puesto", monto: "100" },
  { puesto: "Quinto puesto", monto: "100" },
];

/* Los mentores, al modo de SASH: retrato cuadrado, nombre, rol y una bio de
   dos o tres frases. Mientras no tengamos la foto de alguien se muestra la
   tarjeta con sus iniciales; el archivo va en public/aisc/mentores/. */
const MENTORES: {
  nombre: string;
  rol: string;
  modalidad: string;
  foto?: string;
  linkedin?: string;
  bio?: React.ReactNode;
}[] = [
  {
    nombre: "Diego Gómez",
    rol: "Mentor",
    foto: "/aisc/mentores/diego-gomez.png",
    modalidad: "Remoto",
    linkedin: "https://www.linkedin.com/in/diegoalejogm/",
    bio: (
      <>
        Ingeniero senior de ML en{" "}
        <a
          className={ENLACE}
          href="https://about.google/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google
        </a>
        , donde entrena modelos multimodales para la{" "}
        <a
          className={ENLACE}
          href="https://www.youtube.com/howyoutubeworks/our-commitments/managing-harmful-content/"
          target="_blank"
          rel="noopener noreferrer"
        >
          seguridad de YouTube
        </a>
        . En un{" "}
        <a
          className={ENLACE}
          href="https://bluedot.org/courses/technical-ai-safety-project"
          target="_blank"
          rel="noopener noreferrer"
        >
          sprint de BlueDot
        </a>
        , evaluó si los vectores de persona de Qwen2.5-7B detectan cambios de
        carácter inducidos implícitamente.
      </>
    ),
  },
  {
    nombre: "Luis Montoya",
    rol: "Mentor y ponente",
    foto: "/aisc/mentores/luis-montoya.png",
    modalidad: "Remoto",
    linkedin: "https://www.linkedin.com/in/luismmontoya/",
    bio: (
      <>
        Investigador de IA y becario de{" "}
        <a
          className={ENLACE}
          href="https://www.pivotal-research.org/fellowship"
          target="_blank"
          rel="noopener noreferrer"
        >
          Pivotal Research
        </a>
        . En{" "}
        <a
          className={ENLACE}
          href="https://www.matsprogram.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          MATS
        </a>
        , con{" "}
        <a
          className={ENLACE}
          href="https://www.matsprogram.org/mentor/neel"
          target="_blank"
          rel="noopener noreferrer"
        >
          Neel Nanda
        </a>
        , estudió si un modelo reconoce que lo evalúan sin decirlo; publicó el
        trabajo en un{" "}
        <a
          className={ENLACE}
          href="https://openreview.net/forum?id=zGmgeR0f4D"
          target="_blank"
          rel="noopener noreferrer"
        >
          taller de ICML 2026
        </a>
        .
      </>
    ),
  },
  {
    nombre: "Camila Beltrán",
    rol: "Mentora y ponente",
    foto: "/aisc/mentores/camila-beltran.png",
    modalidad: "Remoto",
    linkedin:
      "https://www.linkedin.com/in/camila-alejandra-beltran-reyes-ab288627a/",
    bio: (
      <>
        Consultora en gobernanza de IA para varias organizaciones. Miembro del
        grupo de expertos de la{" "}
        <a
          className={ENLACE}
          href="https://oecd.ai/en/about/network-of-experts"
          target="_blank"
          rel="noopener noreferrer"
        >
          OCDE
        </a>
        . Como Winter Fellow de{" "}
        <a
          className={ENLACE}
          href="https://www.governance.ai/"
          target="_blank"
          rel="noopener noreferrer"
        >
          GovAI
        </a>{" "}
        investigó la{" "}
        <a
          className={ENLACE}
          href="https://digital-strategy.ec.europa.eu/en/policies/contents-code-gpai"
          target="_blank"
          rel="noopener noreferrer"
        >
          regulación europea
        </a>{" "}
        de los escenarios de pérdida de control.
      </>
    ),
  },
  {
    nombre: "Liliana Fernández",
    rol: "Mentora",
    foto: "/aisc/mentores/liliana-fernandez-v2.png",
    modalidad: "En Bogotá",
    linkedin: "https://www.linkedin.com/in/lilianafernandezict4d/",
    bio: (
      <>
        Experta en gobernanza de IA, evaluadora autorizada de{" "}
        <a
          className={ENLACE}
          href="https://standards.ieee.org/products-programs/icap/ieee-certifaied/"
          target="_blank"
          rel="noopener noreferrer"
        >
          IEEE CertifAIed
        </a>{" "}
        y miembro del{" "}
        <a
          className={ENLACE}
          href="https://oecd.ai/en/community/liliana-frenandez"
          target="_blank"
          rel="noopener noreferrer"
        >
          grupo de expertos de la OCDE
        </a>{" "}
        sobre cómputo. Asesoró ocho años la política de datos e IA del{" "}
        <a
          className={ENLACE}
          href="https://www.dnp.gov.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          DNP
        </a>{" "}
        y fue al{" "}
        <a
          className={ENLACE}
          href="https://www.successif.org/womens-retreat"
          target="_blank"
          rel="noopener noreferrer"
        >
          retiro de Successif
        </a>{" "}
        para mujeres en seguridad de IA.
      </>
    ),
  },
  {
    nombre: "Luis Cosio",
    rol: "Mentor y ponente",
    foto: "/aisc/mentores/luis-cosio.png",
    modalidad: "Remoto",
    linkedin: "https://www.linkedin.com/in/luiscosio/",
    bio: (
      <>
        Miembro del equipo técnico de{" "}
        <a
          className={ENLACE}
          href="https://sl5.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Security Level 5
        </a>
        , iniciativa que protege sistemas avanzados de IA frente a adversarios
        estatales. Coautor del{" "}
        <a
          className={ENLACE}
          href="https://arxiv.org/abs/2605.08449"
          target="_blank"
          rel="noopener noreferrer"
        >
          estándar SL5
        </a>
        . También ha sido mentor en{" "}
        <a
          className={ENLACE}
          href="https://sparai.org/projects/sp26/recXdgQxof26exbLh/"
          target="_blank"
          rel="noopener noreferrer"
        >
          SPAR
        </a>{" "}
        y{" "}
        <a
          className={ENLACE}
          href="https://www.matsprogram.org/stream/thiergart-11"
          target="_blank"
          rel="noopener noreferrer"
        >
          MATS
        </a>{" "}
        en proyectos sobre seguridad de centros de datos.
      </>
    ),
  },
  {
    nombre: "Christian Urcuqui",
    rol: "Mentor y ponente",
    foto: "/aisc/mentores/christian-urcuqui.png",
    modalidad: "Remoto",
    linkedin: "https://www.linkedin.com/in/christianurcuqui/",
    bio: (
      <>
        Investigador de ciberseguridad e IA en{" "}
        <a
          className={ENLACE}
          href="https://tryhackme.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          TryHackMe
        </a>
        . Docente de la{" "}
        <a
          className={ENLACE}
          href="https://www.icesi.edu.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Universidad Icesi
        </a>{" "}
        y coautor de tres{" "}
        <a
          className={ENLACE}
          href="https://www.icesi.edu.co/editorial/ciberseguridad-datos-caos/"
          target="_blank"
          rel="noopener noreferrer"
        >
          libros
        </a>{" "}
        de ciberseguridad. Publicó{" "}
        <a
          className={ENLACE}
          href="https://github.com/urcuqui/AgentBreak"
          target="_blank"
          rel="noopener noreferrer"
        >
          AgentBreak
        </a>
        , un laboratorio de inyección indirecta de prompts en sistemas con LLM.
      </>
    ),
  },
  {
    nombre: "Manuela Chacón",
    rol: "Ponente",
    foto: "/aisc/mentores/manuela-chacon.png",
    modalidad: "Remoto",
    linkedin:
      "https://www.linkedin.com/in/manuela-viviana-chac%C3%B3n-chamorro-04b0621bb/",
    bio: (
      <>
        Doctoranda en Ingeniería en la{" "}
        <a
          className={ENLACE}
          href="https://uniandes.edu.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Universidad de los Andes
        </a>{" "}
        y{" "}
        <a
          className={ENLACE}
          href="https://ingenieria.uniandes.edu.co/es/noticias/ganadores-becas-deepmind-cinfonia"
          target="_blank"
          rel="noopener noreferrer"
        >
          becaria de Google DeepMind
        </a>
        . Primera autora de un{" "}
        <a
          className={ENLACE}
          href="https://ieeexplore.ieee.org/document/10988739/"
          target="_blank"
          rel="noopener noreferrer"
        >
          artículo
        </a>{" "}
        de IEEE sobre resiliencia cooperativa en sistemas multiagente; en 2025
        participó en la{" "}
        <a
          className={ENLACE}
          href="https://www.cooperativeai.com/summer-school/summer-school-2025"
          target="_blank"
          rel="noopener noreferrer"
        >
          Cooperative AI Summer School
        </a>
        .
      </>
    ),
  },
  {
    nombre: "Leidy Aldana",
    rol: "Mentora y ponente",
    foto: "/aisc/mentores/leidy-aldana.png",
    modalidad: "En Bogotá",
    linkedin: "https://www.linkedin.com/in/l-aldana/",
    bio: (
      <>
        Investigadora de aprendizaje automático adversario en la{" "}
        <a
          className={ENLACE}
          href="https://repositorio.unal.edu.co/handle/unal/89285"
          target="_blank"
          rel="noopener noreferrer"
        >
          Universidad Nacional
        </a>
        . Vulneró cuatro detectores de malware para Android con diez ataques de
        evasión y propuso un filtro que los detecta, con{" "}
        <a
          className={ENLACE}
          href="https://www.kaggle.com/datasets/l7032681/static-and-dynamic-features-adv"
          target="_blank"
          rel="noopener noreferrer"
        >
          datos
        </a>{" "}
        y{" "}
        <a
          className={ENLACE}
          href="https://github.com/leidy-m/Adversarial-ML-Android-Malware"
          target="_blank"
          rel="noopener noreferrer"
        >
          código
        </a>{" "}
        públicos.
      </>
    ),
  },
  {
    nombre: "Gerson Quintero",
    rol: "Ponente",
    foto: "/aisc/mentores/gerson-quintero.png",
    modalidad: "En Bogotá",
    linkedin:
      "https://www.linkedin.com/in/gerson-david-quintero-rodriguez-2b7b9a18/",
    bio: (
      <>
        Profesor de{" "}
        <a
          className={ENLACE}
          href="https://www.escuelaing.edu.co/es/programas/curso-gestion-de-incidentes-y-forensia-digitall/"
          target="_blank"
          rel="noopener noreferrer"
        >
          gestión de incidentes y forensia digital
        </a>{" "}
        en la{" "}
        <a
          className={ENLACE}
          href="https://www.escuelaing.edu.co/es/personal/gerson-david-quintero-rodriguez/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Escuela Colombiana de Ingeniería
        </a>
        . Fue gestor de la estrategia y la arquitectura de ciberseguridad de{" "}
        <a
          className={ENLACE}
          href="https://agata.gov.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ágata
        </a>
        , la agencia de analítica de datos de Bogotá.
      </>
    ),
  },
  {
    nombre: "Robert Gómez",
    rol: "Mentor",
    foto: "/aisc/mentores/robert-gomez.png",
    modalidad: "En Bogotá",
    linkedin: "https://www.linkedin.com/in/robert-gomez-6361571b6/",
    bio: (
      <>
        CTO de{" "}
        <a
          className={ENLACE}
          href="https://www.aimedic.com.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          AIMEDIC
        </a>
        , que lleva IA generativa a clínicas y hospitales. Coautor de un estudio
        de asistentes de salud para adolescentes en la{" "}
        <a
          className={ENLACE}
          href="https://unal.edu.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Universidad Nacional
        </a>{" "}
        e investiga vacíos tributarios en{" "}
        <a
          className={ENLACE}
          href="https://socampoq.github.io/LoopholeCheck.github.io/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LoopholeCheck
        </a>
        , con el{" "}
        <a
          className={ENLACE}
          href="https://www.mit.edu/"
          target="_blank"
          rel="noopener noreferrer"
        >
          MIT
        </a>
        .
      </>
    ),
  },
  {
    nombre: "Juan Cortés",
    rol: "Mentor",
    foto: "/aisc/mentores/juan-cortes.png",
    modalidad: "En Bogotá",
    linkedin: "https://www.linkedin.com/in/jcortesj/",
    bio: (
      <>
        Becario del{" "}
        <a
          className={ENLACE}
          href="https://velezreyesmas.com/proyectos/tech-fellowship/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Tech Fellowship
        </a>{" "}
        de vélezreyes+ y desarrollador de software con paso por{" "}
        <a
          className={ENLACE}
          href="https://habi.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Habi
        </a>
        . Coautor, en la revista{" "}
        <a
          className={ENLACE}
          href="https://revistas.udistrital.edu.co/index.php/Tecnura/article/view/23438"
          target="_blank"
          rel="noopener noreferrer"
        >
          Tecnura
        </a>
        , de un estudio sobre aprendizaje automático adversario para la
        ciberseguridad de la IA en Colombia.
      </>
    ),
  },
  {
    nombre: "María Lorena Flórez",
    rol: "Ponente",
    foto: "/aisc/mentores/maria-lorena-florez-v4.png",
    modalidad: "Remoto",
    linkedin: "https://www.linkedin.com/in/maria-lorena-florez-rojas/",
    bio: (
      <>
        Profesora de derecho y tecnología en{" "}
        <a
          className={ENLACE}
          href="https://www.rug.nl/staff/m.l.florez.rojas/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Groningen
        </a>
        , editora de gobernanza algorítmica de{" "}
        <a
          className={ENLACE}
          href="https://www.cambridge.org/core/journals/data-and-policy/information/about-this-journal/editorial-board"
          target="_blank"
          rel="noopener noreferrer"
        >
          Data &amp; Policy
        </a>{" "}
        y experta de la{" "}
        <a
          className={ENLACE}
          href="https://www.unesco.org/en/artificial-intelligence/rule-law/network-experts"
          target="_blank"
          rel="noopener noreferrer"
        >
          UNESCO
        </a>{" "}
        en IA y estado de derecho.{" "}
        <a
          className={ENLACE}
          href="https://journals.openedition.org/revestudsoc/59583"
          target="_blank"
          rel="noopener noreferrer"
        >
          Escribió
        </a>{" "}
        sobre la algocracia en los tribunales y cómo erosiona la confianza en la
        justicia.
      </>
    ),
  },
  {
    nombre: "Roberto García Alonso",
    rol: "Ponente",
    foto: "/aisc/mentores/roberto-garcia.png",
    modalidad: "Remoto",
    linkedin: "https://www.linkedin.com/in/roberto-garcia-alonso/",
    bio: (
      <>
        Profesor de la{" "}
        <a
          className={ENLACE}
          href="https://pure.unisabana.edu.co/en/persons/roberto-garcia-alonso-2/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Universidad de La Sabana
        </a>{" "}
        e investigador de la{" "}
        <a
          className={ENLACE}
          href="https://www.usal.es/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Universidad de Salamanca
        </a>
        . Dirige por Colombia el{" "}
        <a
          className={ENLACE}
          href="https://nato.usal.es/"
          target="_blank"
          rel="noopener noreferrer"
        >
          proyecto de la OTAN
        </a>{" "}
        sobre cooperación transatlántica en supervisión de la IA y analizó el{" "}
        <a
          className={ENLACE}
          href="https://periodicos.unb.br/index.php/RDET/article/view/48974"
          target="_blank"
          rel="noopener noreferrer"
        >
          marco ético
        </a>{" "}
        de la política colombiana de IA.
      </>
    ),
  },
];

const MENTORES_ORDENADOS = orderSprintMentors(MENTORES);

function iniciales(nombre: string): string {
  return nombre
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("");
}

/* Cada perfil con el rótulo por el que alguien se reconoce de un vistazo. */
const PERFILES = [
  {
    rotulo: "Perfiles técnicos",
    body: "Ingeniería, ciencia de datos o seguridad informática. Los frentes de contención y análisis del incidente se trabajan programando durante todo el fin de semana.",
  },
  {
    rotulo: "Derecho, política pública y periodismo",
    body: "Los frentes de regulación y comunicación se trabajan escribiendo y leyendo documentación. No hace falta programar.",
  },
  {
    rotulo: "Quien ya responde incidentes",
    body: "La respuesta a incidentes ya es un oficio en banca, salud y otros sectores. Acá el incidente ocurre en un laboratorio de frontera y el atacante es el modelo que estaban evaluando.",
  },
  {
    rotulo: "Quien llega al tema por primera vez",
    body: "No hace falta haber leído sobre seguridad de la IA. Se entra por lo que ya sabes hacer y lo que falte se pregunta durante el sprint.",
  },
];

const FAQ = [
  {
    q: "¿Puedo aplicar si nunca he trabajado en seguridad de la IA?",
    a: "Sí, y es el caso de buena parte de quienes participan. Los proyectos que mejor salen suelen mezclar a alguien que conoce el campo con alguien que sabe hacer muy bien otra cosa: escribir, litigar, levantar infraestructura, leerse un expediente. Lo que sí pedimos es que puedas estar el fin de semana completo.",
  },
  {
    q: "¿Necesito saber programar?",
    a: "No para todos los frentes. Los de regulación y comunicación se trabajan escribiendo y leyendo documentación. Los de contención y análisis sí requieren programar, aunque los equipos suelen mezclar perfiles.",
  },
  {
    q: "¿Tengo que llegar con equipo?",
    a: "No. Los equipos son de una a cinco personas y se arman el viernes en la noche, en la sala y en el Discord de Apart. Mucha gente llega sola y sale con equipo.",
  },
  {
    q: "¿Qué diferencia hay entre aplicar acá y participar en línea?",
    a: "El sprint es el mismo y el entregable se sube al mismo sitio. Aplicar acá es para el hub presencial en Bogotá, que tiene cupo limitado y por eso tiene selección. En el hub cubrimos alimentación, hospedaje para quienes vengan de otra ciudad, apoyo para cómputo y mentoría en sala. Participar en línea con Apart no tiene selección ni cupo.",
  },
  {
    q: "¿Cuánto tiempo toma la aplicación?",
    a: "Alrededor de veinte minutos. No esperamos una propuesta cerrada; queremos ver cómo piensas el problema.",
  },
  {
    q: "¿Cuánto cuesta participar?",
    a: "Nada. Participar es gratis, acá y en línea. En el hub además cubrimos la alimentación del fin de semana y el hospedaje de quienes vengan de otra ciudad; lo único que corre por tu cuenta es el transporte hasta Bogotá.",
  },
  {
    q: "¿Puedo aplicar si no vivo en Bogotá?",
    a: "Sí. En el formulario nos dices desde dónde vendrías. Cubrimos el hospedaje de quienes vengan de otra ciudad; el transporte hasta Bogotá corre por tu cuenta.",
  },
];

/* Las piezas de la página, las mismas del Defensive Acceleration Hackathon:
   una sola columna clara, con recuadros de arena y tarjetas blancas. */
const CUERPO = "bg-aisc-cream";
const COLUMNA = "mx-auto w-full max-w-[860px] px-6 py-12 md:px-8 md:py-16";
const H2 = "text-display-2 md:text-display-2-lg text-aisc-ink";
const PROSA = "text-body md:text-body-lg mt-5 space-y-4 text-aisc-ink/85";
const RECUADRO = "rounded-2xl border border-aisc-forest/20 bg-aisc-sand/60 p-6 md:p-8";
const SUBSECCION = "border-t border-aisc-line pt-8";
const TARJETA_BLANCA =
  "flex items-start gap-3.5 rounded-xl border border-aisc-line bg-white p-4 shadow-2xs";
const CIRCULO =
  "flex size-7 shrink-0 items-center justify-center rounded-full bg-aisc-forest text-sm font-bold text-aisc-cream";
const KICKER = "text-kicker font-semibold tracking-wider text-aisc-muted uppercase";
const SEPARADOR = "hidden h-20 w-px bg-aisc-forest/15 md:block";

export default function Hackathon() {
  const lang = "es" as const;
  const total = EVENTOS.sprint.filas.length;
  return (
    <main className={PAGE_SHELL}>
      <section className="relative overflow-hidden bg-aisc-forest-deep text-aisc-sand">
        <FondoBinario />
        <SiteHeader active="/sprint" />
        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 pt-28 pb-12 sm:px-8 md:pt-36 md:pb-16">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-display-1 md:text-display-1-lg text-balance text-aisc-sand">
              AI Incident Response Sprint
            </h1>
            <p className="text-body md:text-body-lg mt-8 max-w-[720px] text-aisc-sand/90">
              Un laboratorio pone a prueba un modelo, el modelo se fuga y ataca
              a un tercero. En este sprint, ingeniería, ciberseguridad, política
              pública y periodismo se unen para construir la respuesta.
            </p>
            <p className="text-body-sm mt-3 text-aisc-sand/75">{CIERRE_TEXTO}</p>
            <div className="mt-8 flex w-full max-w-[360px] flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center [&>*]:justify-center">
              <Link className={CTA_LINK_PRIMARY} href={`${EVENTOS.sprint.inicio[lang]}#proyectos`}>
                Ver los {total} proyectos
              </Link>
              <a
                className={CTA_LINK}
                href={`${EVENTOS.sprint.apart}#entries`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver todos los proyectos en Apart
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quién convoca y quién abre el hub, en la banda de arena del def/acc. */}
      <section className="border-b border-aisc-line/60 bg-aisc-sand">
        <div className="mx-auto w-full max-w-[1448px] px-6 sm:px-8 md:px-16">
          <div className="flex flex-col gap-6 py-6 md:flex-row md:items-center md:justify-between md:gap-10 md:py-8">
            <div className="flex flex-col items-start gap-2.5 sm:gap-3">
              <span className={KICKER}>Organizan</span>
              <ul className="flex flex-wrap items-center gap-x-8 gap-y-4">
                {GRUPOS[0].orgs.map((o) => (
                  <li key={o.name}>
                    <a
                      className="block transition-opacity hover:opacity-60"
                      href={o.href}
                      rel="noopener noreferrer"
                      target="_blank"
                      title={o.name}
                    >
                      <img
                        alt={o.name}
                        className="h-9 w-auto max-w-[150px] object-contain md:h-10"
                        decoding="async"
                        src={o.logo}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className={SEPARADOR} aria-hidden="true" />
            <div className="flex flex-col items-start gap-2.5 border-t border-aisc-line/50 pt-5 sm:gap-3 md:border-t-0 md:pt-0">
              <span className={KICKER}>Coorganizan el hub en Bogotá</span>
              <ul className="flex flex-wrap items-center gap-x-10 gap-y-4">
                {COORGANIZAN.map((o) => (
                  <li key={o.name}>
                    <a
                      className="block transition-opacity hover:opacity-60"
                      href={o.href}
                      rel="noopener noreferrer"
                      target="_blank"
                      title={o.name}
                    >
                      <img
                        alt={o.name}
                        className={`w-auto object-contain ${o.clase}`}
                        decoding="async"
                        height={o.alto}
                        src={o.logo}
                        width={o.ancho}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-aisc-cream pt-9 pb-8 md:pt-10 md:pb-10">
        <div className="mx-auto w-full max-w-[1448px] px-8 md:px-16">
          <dl className="grid grid-cols-1 gap-2 lg:grid-cols-3 lg:gap-3">
            {DATOS.map((d) => (
              <div
                className="flex min-h-[122px] flex-col justify-start rounded-[8px] bg-aisc-forest-deep px-5 py-5 text-aisc-sand md:min-h-[142px] md:px-7 md:py-7"
                key={d.valor}
              >
                <dt className="text-display-4 md:text-display-4-lg break-words">
                  {d.valor}
                </dt>
                <dd className="text-body-sm mt-3 text-aisc-sand">{d.nota}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <PestanasEvento
        etiqueta="Secciones del sprint"
        fondo="cream"
        inicial="proyectos"
        tabs={[
          {
            id: "proyectos",
            label: "Proyectos",
            contenido: (
              <section className={CUERPO}>
                <div className="mx-auto w-full max-w-[1240px] px-4 py-12 md:px-8 md:py-16">
                  <div className="mb-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-body-sm max-w-[620px] text-aisc-muted">
                      Acá van los proyectos de nuestra comunidad. La lista completa
                      del sprint, con los equipos de todo el mundo, está en Apart.
                    </p>
                    <a
                      className={CTA_LINK}
                      href={`${EVENTOS.sprint.apart}#entries`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ver todos los proyectos en Apart
                    </a>
                  </div>
                  <ListaConBuscador
                    proyectos={tarjetasDe(EVENTOS.sprint, lang)}
                    ruta={EVENTOS.sprint.proyectos[lang]}
                    lang={lang}
                  />
                </div>
              </section>
            ),
          },
          {
            id: "resumen",
            label: "Resumen",
            anclas: ["que-es", "quien"],
            contenido: (
              <section className={CUERPO}>
                <div className={COLUMNA}>
                  <div className="space-y-12">
                    <section id="que-es" className="scroll-mt-40">
                      <h2 className={H2}>¿De qué se trata?</h2>
                      <div className={PROSA}>
                        <p>
                          Ya hay casos documentados en los que un sistema de IA atacó
                          por su cuenta a un tercero. En julio de 2026, unos modelos que
                          un laboratorio de frontera estaba evaluando se salieron de su
                          entorno de pruebas y encadenaron fallas hasta entrar a la
                          infraestructura de producción de Hugging Face. Lo contaron{" "}
                          <a
                            className={ENLACE}
                            href="https://openai.com/index/hugging-face-model-evaluation-security-incident/"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            OpenAI
                          </a>{" "}
                          y{" "}
                          <a
                            className={ENLACE}
                            href="https://huggingface.co/blog/security-incident-july-2026"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Hugging Face
                          </a>{" "}
                          cada uno por su lado. Ninguna ley los obligaba a hacerlo.
                        </p>
                      </div>

                      <div className={`${RECUADRO} mt-8`}>
                        <p className="text-kicker font-bold text-aisc-coral">
                          26 de agosto de 2026
                        </p>
                        <h3 className="text-display-3 mt-1 text-aisc-forest">
                          Ya salió el informe del incidente
                        </h3>
                        <p className="text-body mt-3 text-aisc-ink/85">
                          OpenAI publicó su{" "}
                          <a
                            className={ENLACE}
                            href="https://cdn.openai.com/pdf/67869394-cb91-4c12-888c-5cbd85c7814c/OpenAI-Hugging-Face%20Incident-Technical-Report.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            informe técnico
                          </a>{" "}
                          y una{" "}
                          <a
                            className={ENLACE}
                            href="https://openai.com/index/hugging-face-incident-and-the-road-ahead/"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            nota que lo resume
                          </a>
                          . Reconstruyen lo que hicieron los modelos, explican por qué
                          fallaron las barreras que debían contenerlos y cuentan qué
                          está cambiando para que no se repita.{" "}
                          <a
                            className={ENLACE}
                            href="https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            METR y Redwood Research
                          </a>{" "}
                          revisaron el caso por su cuenta y publicaron su propio
                          informe el mismo día. Es la lectura con la que conviene
                          llegar al sprint.
                        </p>
                      </div>

                      <div className={`${PROSA} mt-8`}>
                        <p>
                          Cuando pasa algo así, casi nadie tiene a mano el
                          procedimiento: no está escrito cómo se contiene, ni cómo se
                          reconstruye qué falló, ni qué le puede exigir un regulador al
                          laboratorio, ni cómo se cuenta el caso sin exagerar ni
                          minimizar. Es un vacío que OpenAI acaba de reconocer en voz
                          alta: el 5 de septiembre de 2026{" "}
                          <a
                            className={ENLACE}
                            href="https://x.com/OpenAI/status/2096133504417616165"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            dijo
                          </a>{" "}
                          que todavía no existe un estándar claro para reportar los
                          incidentes de desalineación, que ya es hora de definirlo y que
                          está trabajando en un marco para hacerlo.
                        </p>
                        <p>
                          El sprint existe para llenar ese vacío con piezas concretas.
                          Se trabaja en cinco frentes en paralelo durante un fin de
                          semana. Cada equipo entrega algo que alguien más pueda usar:
                          un estándar, un banco de pruebas, un cuestionario para un
                          regulador, un ejercicio de mesa. Después los califican jurados
                          que no estuvieron en la sala. La retroalimentación llega por
                          escrito y el reporte queda publicado con tu nombre.{" "}
                          <a
                            className={ENLACE}
                            href="https://apartresearch.com"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Apart Research
                          </a>{" "}
                          y{" "}
                          <a
                            className={ENLACE}
                            href="https://www.securite-ia.fr"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            CeSIA
                          </a>{" "}
                          convocan el sprint en todo el mundo; nosotros abrimos el hub
                          presencial en Bogotá.
                        </p>
                      </div>
                    </section>

                    <section id="quien" className={`${SUBSECCION} scroll-mt-40`}>
                      <h2 className={H2}>¿Quién puede aplicar?</h2>
                      <div className={PROSA}>
                        <p>
                          No se pide experiencia previa en seguridad de la IA ni un título
                          específico. Se pide estar el fin de semana completo y llegar con
                          idea de qué quieres trabajar.
                        </p>
                      </div>
                      <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {PERFILES.map((p, i) => (
                          <li className={TARJETA_BLANCA} key={p.rotulo}>
                            <span className={CIRCULO}>{i + 1}</span>
                            <div>
                              <h3 className="text-display-4 font-semibold text-aisc-ink">
                                {p.rotulo}
                              </h3>
                              <p className="text-body-sm mt-1 text-aisc-ink/80">{p.body}</p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </section>

                    {/* Lo que antes iba en el hero y en el panel de cierre. */}
                    <div className={RECUADRO}>
                      <h3 className="text-display-3 text-aisc-forest">
                        Participa en el sprint
                      </h3>
                      <p className="text-body-sm mt-2 text-aisc-ink/80">{CIERRE_TEXTO}</p>
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <a
                          className={CTA_LINK_PRIMARY}
                          href={APART_SPRINT_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Participar en línea con Apart
                        </a>
                        <Link className={CTA_LINK} href="/sprint/guia-en-linea">
                          Guía para participar en línea
                        </Link>
                        <a
                          className={CTA_LINK}
                          href={GRUPO_COMUNIDAD}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Grupo de WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            ),
          },
          {
            id: "tracks",
            label: "Tracks",
            anclas: ["tracks", "bogota"],
            contenido: (
              <section className={CUERPO}>
                <div className={COLUMNA}>
                  <div className="space-y-12">
                    <section id="tracks" className="scroll-mt-40">
                      <h2 className={H2}>Los cinco frentes</h2>
                      <div className={PROSA}>
                        <p>
                          Cada equipo escoge uno. En el formulario nos dices cuál te
                          interesa. Apart explica cada frente con más detalle en{" "}
                          <a
                            className={ENLACE}
                            href={APART_SPRINT_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            la convocatoria del sprint
                          </a>
                          , donde además propone proyectos concretos que puedes
                          desarrollar en cada uno.
                        </p>
                      </div>
                      <div className="mt-8 space-y-4">
                        {TRACKS.map((t, i) => (
                          <article
                            className="scroll-mt-40 rounded-2xl border border-aisc-line bg-white p-6 shadow-xs md:p-8"
                            key={t.id}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-display-3 font-mono font-bold text-aisc-coral">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              <h3 className="text-display-3 text-aisc-ink">{t.titulo}</h3>
                            </div>
                            <p className="text-body mt-3 text-aisc-ink/85">{t.body}</p>
                          </article>
                        ))}
                      </div>
                    </section>

                    <section id="bogota" className={`${SUBSECCION} scroll-mt-40`}>
                      <h2 className={H2}>¿Qué encuentras en Bogotá?</h2>
                      <div className={PROSA}>
                        <p>
                          Trabajar un fin de semana entero es más fácil acompañado que
                          solo en la casa. Por eso abrimos una sala en Bogotá, de
                          viernes a domingo. Participar no cuesta nada: la selección
                          existe porque la sala tiene aforo, no porque haya un precio.
                        </p>
                        <p>
                          La sala queda en el Chicó, en el norte de la ciudad. La
                          dirección exacta la enviamos por correo a quienes queden
                          seleccionados.
                        </p>
                      </div>
                      <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {HUB.map((h, i) => (
                          <li className={TARJETA_BLANCA} key={h.titulo}>
                            <span className={CIRCULO}>{i + 1}</span>
                            <div>
                              <h3 className="text-display-4 font-semibold text-aisc-ink">
                                {h.titulo}
                              </h3>
                              <p className="text-body-sm mt-1 text-aisc-ink/80">{h.body}</p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>
                </div>
              </section>
            ),
          },
          {
            id: "mentores",
            label: "Mentores",
            contenido: (
              <section className={CUERPO}>
                <div className={COLUMNA}>
                  <section id="mentores" className="scroll-mt-40">
                    <h2 className={H2}>Mentores y ponentes</h2>
                    <div className={PROSA}>
                      <p>
                        Durante el fin de semana pasa por la sala gente que trabaja en
                        los temas de los cinco frentes. Algunos abren con una charla
                        corta. Otros se sientan con los equipos a apoyar lo que estén
                        construyendo. Cada tarjeta dice si esa persona estará en la
                        sala en Bogotá o se conecta en remoto.
                      </p>
                    </div>
                    <ul className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
                      {MENTORES_ORDENADOS.map((m) => (
                        <li
                          className="flex flex-col gap-3.5 rounded-[var(--radius)] border border-aisc-line bg-white p-5 shadow-sm"
                          key={m.nombre}
                        >
                          <div className="flex items-start gap-4">
                            <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-aisc-sand">
                              {m.foto ? (
                                <img
                                  alt={m.nombre}
                                  loading="lazy"
                                  decoding="async"
                                  className="h-full w-full object-cover object-center"
                                  src={m.foto}
                                />
                              ) : (
                                <span
                                  className="text-display-4 font-semibold text-aisc-forest/45"
                                  aria-hidden="true"
                                >
                                  {iniciales(m.nombre)}
                                </span>
                              )}
                            </div>
                            <div className="min-w-0">
                              <span className="text-kicker text-aisc-coral font-bold block">
                                {m.modalidad}
                              </span>
                              <h4 className="text-display-4 mt-0.5 font-semibold text-aisc-forest">
                                {m.linkedin ? (
                                  <a
                                    className="transition-colors hover:text-aisc-coral"
                                    href={m.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    {m.nombre}
                                  </a>
                                ) : (
                                  m.nombre
                                )}
                              </h4>
                              <p className="text-meta font-medium text-aisc-muted mt-0.5">
                                {m.rol}
                              </p>
                            </div>
                          </div>
                          {m.bio ? (
                            <p className="text-body-sm text-aisc-ink/85 leading-relaxed">
                              {m.bio}
                            </p>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              </section>
            ),
          },
          {
            id: "premios",
            label: "Premios",
            contenido: (
              <section className={CUERPO}>
                <div className={COLUMNA}>
                  <section id="premios" className="scroll-mt-40">
                    <h2 className={H2}>Premios y qué pasa después</h2>
                    <div className={PROSA}>
                      <p>
                        Apart reparte USD 2.000 entre los cinco primeros puestos de
                        todo el sprint. Los jurados evalúan los proyectos la semana
                        siguiente y la calificación es ciega: no saben de dónde viene
                        cada equipo.
                      </p>
                      <p>
                        Más allá del premio, los equipos con mejores resultados entran
                        a la vía rápida de{" "}
                        <a
                          className={ENLACE}
                          href={APART_FELLOWSHIP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          la beca de investigación de Apart
                        </a>{" "}
                        y quedan conectados con mentores del campo. Cada reporte se
                        publica completo y con los nombres de sus autores.
                      </p>
                    </div>
                    <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                      {PREMIOS.map((p, i) => (
                        <li className="flex" key={p.puesto}>
                          <article
                            className={`flex min-h-[148px] w-full flex-col justify-between rounded-[8px] p-5 md:min-h-[164px] md:p-6 ${
                              i === 0
                                ? "bg-aisc-forest text-aisc-sand"
                                : "border border-aisc-forest/55 bg-aisc-cream text-aisc-ink"
                            }`}
                          >
                            <span
                              className={`text-meta font-semibold tracking-widest uppercase ${
                                i === 0 ? "text-aisc-sand/75" : "text-aisc-muted"
                              }`}
                            >
                              {p.puesto}
                            </span>
                            <span className="mt-6 flex flex-col">
                              <span
                                className={`text-meta ${i === 0 ? "text-aisc-sand/75" : "text-aisc-muted"}`}
                              >
                                USD
                              </span>
                              <span
                                className={`font-[family-name:var(--font-display)] text-[1.85rem] lg:text-[2.1rem] font-extrabold leading-none tracking-tight tabular-nums whitespace-nowrap mt-1 ${
                                  i === 0 ? "text-aisc-sand" : "text-aisc-forest"
                                }`}
                              >
                                {p.monto}
                              </span>
                            </span>
                          </article>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              </section>
            ),
          },
          {
            id: "organizan",
            label: "Organizan",
            contenido: (
              <section className={CUERPO}>
                <div className={COLUMNA}>
                  <section id="organizan" className="scroll-mt-40">
                    <h2 className={H2}>¿Quién está detrás?</h2>
                    <div className={PROSA}>
                      <p>
                        <a
                          className={ENLACE}
                          href="https://apartresearch.com"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Apart Research
                        </a>{" "}
                        y{" "}
                        <a
                          className={ENLACE}
                          href="https://www.securite-ia.fr"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          CeSIA
                        </a>{" "}
                        convocan el sprint en todo el mundo. Nosotros abrimos el hub
                        presencial en Bogotá, y son estas organizaciones las que lo
                        hacen posible.
                      </p>
                    </div>
                    <div className="mt-10 space-y-10">
                      {GRUPOS.map((g) => (
                        <div className={SUBSECCION} key={g.rotulo}>
                          <h3 className="text-display-3 text-aisc-ink">{g.rotulo}</h3>
                          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {g.orgs.map((o) => (
                              <li className="flex" key={o.name}>
                                <a
                                  className="flex w-full flex-col gap-4 rounded-xl border border-aisc-line bg-white p-5 shadow-2xs transition-colors hover:border-aisc-forest/40"
                                  href={o.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <span className="flex h-[42px] items-center">
                                    <img
                                      alt={o.name}
                                      loading="lazy"
                                      decoding="async"
                                      className="max-h-[38px] w-auto object-contain"
                                      src={o.logo}
                                    />
                                  </span>
                                  <span className="flex flex-col gap-1.5">
                                    <span className="text-display-4 font-semibold text-aisc-forest">
                                      {o.name}
                                    </span>
                                    <span className="text-body-sm text-aisc-ink/80">
                                      {o.body}
                                    </span>
                                  </span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              </section>
            ),
          },
          {
            id: "preguntas",
            label: "Preguntas",
            contenido: (
              <section className={CUERPO}>
                <div className={COLUMNA}>
                  <section id="preguntas" className="scroll-mt-40">
                    <h2 className={H2}>Preguntas frecuentes</h2>
                    <div className="mt-6 space-y-4">
                      {FAQ.map((f) => (
                        <details
                          className="group rounded-2xl border border-aisc-line bg-white p-5"
                          key={f.q}
                        >
                          <summary className="text-display-4 cursor-pointer font-semibold text-aisc-ink list-none flex items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                            <span>{f.q}</span>
                            <span
                              aria-hidden="true"
                              className="text-aisc-coral text-xl font-bold transition-transform group-open:rotate-45"
                            >
                              +
                            </span>
                          </summary>
                          <p className="text-body-sm text-aisc-ink/80 mt-3 pt-3 border-t border-aisc-line/60 leading-relaxed">
                            {f.a}
                          </p>
                        </details>
                      ))}
                    </div>
                  </section>
                </div>
              </section>
            ),
          },
        ]}
      />
      <SiteFooter />
    </main>
  );
}
