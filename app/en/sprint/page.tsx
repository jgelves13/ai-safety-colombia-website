import type { Metadata } from "next";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { HeroHackathon } from "@/components/hero-hackathon";
import {
  CTA_LINK,
  CTA_LINK_PRIMARY,
  CTA_PATTERN_BOTTOM,
  CTA_PATTERN_TOP,
  HERO_FUGA_CLASS,
  HERO_INNER,
  HERO_SECTION,
  PAGE_SHELL,
} from "@/components/ui";
import {
  APART_FELLOWSHIP_URL,
  APART_SPRINT_URL,
  CIERRE_TEXTO_IDIOMA,
  GRUPO_COMUNIDAD,
} from "@/app/sprint/datos";
import { alternativas } from "@/lib/idiomas";
import { orderSprintMentors } from "@/lib/sprint-mentor-order.mjs";
import PestanasEvento from "@/components/pestanas-evento";
import { ListaConBuscador } from "@/components/defacc-proyectos-cliente";
import { EVENTOS, tarjetasDe } from "@/lib/hackatones-pasados";

const CIERRE_TEXTO = CIERRE_TEXTO_IDIOMA.en;

export const metadata: Metadata = {
  title: "AI Incident Response Sprint",
  description:
    "11 to 13 September 2026. Apart Research and CeSIA convene the sprint on AI incident response. Applications to the Bogotá hub are closed; you can still take part online with Apart and join the WhatsApp group.",
  alternates: {
    canonical: "/en/sprint",
    languages: alternativas("/en/sprint"),
  },
};

const ENLACE =
  "text-aisc-forest underline underline-offset-[3px] transition-colors hover:text-aisc-forest-deep";

/* Los tres datos que alguien busca antes de leer nada más. Una cifra grande y
   una línea de apoyo, sin más: es lo que hace que se lean de un vistazo. */
const DATOS = [
  {
    valor: "11 to 13 September",
    nota: "One weekend, from Friday afternoon to Sunday night",
  },
  {
    valor: "Bogotá and online",
    nota: "In-person hub in Chicó, Bogotá",
  },
  {
    valor: "USD 2,000 in prizes",
    nota: "Five winners worldwide, picked by Apart across the whole sprint",
  },
];

/* Los cinco tracks son de Apart. La descripción resume lo que su convocatoria
   pide como entregable, no lo que a nosotros nos parece interesante. */
const TRACKS = [
  {
    id: "contencion",
    titulo: "Containment standards",
    body: "Write the minimum any sandboxed evaluation should run under. This track is for whoever can propose a control matrix by attack phase, or package mitigations so that a third party can verify they are met.",
  },
  {
    id: "analisis",
    titulo: "Incident analysis",
    body: "Reconstruct what happened and where the monitoring failed. What is wanted here: questions someone can actually answer, checks that can be run tomorrow, and causal explanations that predict something.",
  },
  {
    id: "regulacion",
    titulo: "Regulatory response",
    body: "Draft information requests a regulator could use almost unedited, stress-test the reporting systems that already exist, and point at the legal gaps they leave behind.",
  },
  {
    id: "comunicacion",
    titulo: "Communication strategy",
    body: "Audit how the press covered the incident and build the kit for communicating the next one. What counts here is staying anchored to the record of what actually happened.",
  },
  {
    id: "abierto",
    titulo: "Open track",
    body: "Any other angle on the same problem. The condition is the usual one: an artefact someone can use and an honest sentence about how far what it shows really goes.",
  },
];

/* Quién convoca el sprint y quién pone la plata del hub. Los logos viven en
   public/aisc/aliados/. */
/* The three Bogotá groups opening the hub with us. The same list feeds the
   strip under the hero and the cards in "Who is behind this?". */
const COORGANIZAN = [
  {
    name: "Young AI Leaders Bogotá",
    body: "Bogotá chapter of the Young AI Leaders network, connected to the International Telecommunication Union's AI for Good platform. It gathers the people building and researching AI in the region.",
    logo: "/aisc/aliados/yail-v2.png",
    clase: "max-h-[60px] max-w-[110px]",
    ancho: 292,
    alto: 240,
    href: "https://www.youngaileadershub.org/",
  },
  {
    name: "Semillero de Modelos Generativos UNAL",
    body: "Student research group at Universidad Nacional. It works on deep learning, diffusion models and natural language processing, with twenty-two public repositories.",
    logo: "/aisc/aliados/simg-unal.png",
    clase: "max-h-[44px] max-w-[128px]",
    ancho: 240,
    alto: 240,
    href: "https://wsimg-un.vercel.app/",
  },
  {
    name: "IEEE Computer Society Uniandes",
    body: "IEEE student chapter at Universidad de los Andes. It runs technical workshops, TechTalks and the CONECS conference, and works on artificial intelligence, cybersecurity and software development.",
    logo: "/aisc/aliados/ieee-cs-uniandes.png",
    clase: "max-h-[44px] max-w-[128px]",
    ancho: 560,
    alto: 167,
    href: "https://www.instagram.com/csuniandes/",
  },
];

const GRUPOS = [
  {
    rotulo: "Sprint organisers",
    orgs: [
      {
        name: "Apart Research",
        body: "AI safety research lab. Convenes the sprint, defines the five tracks, puts up the prizes and publishes the reports.",
        logo: "/aisc/aliados/apart.png",
        href: "https://apartresearch.com",
      },
      {
        name: "CeSIA",
        body: "France's centre for AI safety. Co-organises the sprint and takes the material that comes out of it to European regulators.",
        logo: "/aisc/aliados/cesia.svg",
        href: "https://www.securite-ia.fr",
      },
    ],
  },
  {
    rotulo: "Co-organising the hub in Bogotá",
    orgs: COORGANIZAN,
  },
  {
    rotulo: "Funding the hub in Bogotá",
    orgs: [
      {
        name: "Apart Research",
        body: "Beyond convening the sprint, it supports the groups that open an in-person hub over the weekend.",
        logo: "/aisc/aliados/apart.png",
        href: "https://apartresearch.com",
      },
      {
        name: "BlueDot Impact",
        body: "Their free courses are the standard way into the field. Through Rapid Grants they fund concrete work: 1.4 million dollars awarded in total and decisions in three days on average.",
        logo: "/aisc/aliados/bluedot.png",
        href: "https://bluedot.org/grants/rapid",
      },
      {
        name: "Pathfinder Fellowship",
        body: "Kairos fellowship for people building AI safety communities. It contributes mentorship and funding for their activities.",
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
    titulo: "Meals",
    body: "We cover meals for the whole weekend, so teams do not have to leave the room to sort it out.",
  },
  {
    titulo: "Compute support",
    body: "Up to USD 50 per team for compute, APIs or services the project uses. The team pays and the hub reimburses against receipts, once the deliverable is submitted to Apart.",
  },
  {
    titulo: "Mentorship in the room",
    body: "People who work in incident response, offensive security and regulation come through the hub over the weekend.",
  },
  {
    titulo: "Room and connectivity",
    body: "A workspace for the whole weekend, with tables for teams and somewhere to plug in.",
  },
  {
    titulo: "People to build a team with",
    body: "Teams form on Friday night, in the room. Plenty of people arrive alone and leave with a team.",
  },
  {
    titulo: "Limited places",
    body: "The hub has a capacity, so there is a selection process. You apply through the form and we let you know by email.",
  },
];

/* Premios de Apart, tal como los publica su convocatoria. */
const PREMIOS = [
  { puesto: "First place", monto: "1,000" },
  { puesto: "Second place", monto: "500" },
  { puesto: "Third place", monto: "300" },
  { puesto: "Fourth place", monto: "100" },
  { puesto: "Fifth place", monto: "100" },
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
    modalidad: "Remote",
    linkedin: "https://www.linkedin.com/in/diegoalejogm/",
    bio: (
      <>
        Senior ML engineer at{" "}
        <a
          className={ENLACE}
          href="https://about.google/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google
        </a>
        , where he trains multimodal models for{" "}
        <a
          className={ENLACE}
          href="https://www.youtube.com/howyoutubeworks/our-commitments/managing-harmful-content/"
          target="_blank"
          rel="noopener noreferrer"
        >
          YouTube’s safety
        </a>
        . In a{" "}
        <a
          className={ENLACE}
          href="https://bluedot.org/courses/technical-ai-safety-project"
          target="_blank"
          rel="noopener noreferrer"
        >
          BlueDot sprint
        </a>
        , he assessed whether the persona vectors of Qwen2.5-7B detect
        implicitly elicited character shifts.
      </>
    ),
  },
  {
    nombre: "Luis Montoya",
    rol: "Mentor and speaker",
    foto: "/aisc/mentores/luis-montoya.png",
    modalidad: "Remote",
    linkedin: "https://www.linkedin.com/in/luismmontoya/",
    bio: (
      <>
        <a
          className={ENLACE}
          href="https://www.pivotal-research.org/fellowship"
          target="_blank"
          rel="noopener noreferrer"
        >
          Pivotal Research
        </a>{" "}
        fellow. At{" "}
        <a
          className={ENLACE}
          href="https://www.matsprogram.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          MATS
        </a>
        , with{" "}
        <a
          className={ENLACE}
          href="https://www.matsprogram.org/mentor/neel"
          target="_blank"
          rel="noopener noreferrer"
        >
          Neel Nanda
        </a>
        , he studied whether models recognize evaluations without saying so; the
        work appeared at an{" "}
        <a
          className={ENLACE}
          href="https://openreview.net/forum?id=zGmgeR0f4D"
          target="_blank"
          rel="noopener noreferrer"
        >
          ICML 2026 workshop
        </a>
        .
      </>
    ),
  },
  {
    nombre: "Camila Beltrán",
    rol: "Mentor and speaker",
    foto: "/aisc/mentores/camila-beltran.png",
    modalidad: "Remote",
    linkedin:
      "https://www.linkedin.com/in/camila-alejandra-beltran-reyes-ab288627a/",
    bio: (
      <>
        AI governance consultant for several organisations. Member of the{" "}
        <a
          className={ENLACE}
          href="https://oecd.ai/en/about/network-of-experts"
          target="_blank"
          rel="noopener noreferrer"
        >
          OECD
        </a>{" "}
        expert group. As a Winter Fellow at{" "}
        <a
          className={ENLACE}
          href="https://www.governance.ai/"
          target="_blank"
          rel="noopener noreferrer"
        >
          GovAI
        </a>{" "}
        she researched the{" "}
        <a
          className={ENLACE}
          href="https://digital-strategy.ec.europa.eu/en/policies/contents-code-gpai"
          target="_blank"
          rel="noopener noreferrer"
        >
          European regulation
        </a>{" "}
        of loss-of-control scenarios.
      </>
    ),
  },
  {
    nombre: "Liliana Fernández",
    rol: "Mentor",
    foto: "/aisc/mentores/liliana-fernandez-v2.png",
    modalidad: "In Bogotá",
    linkedin: "https://www.linkedin.com/in/lilianafernandezict4d/",
    bio: (
      <>
        An AI governance expert, an authorized{" "}
        <a
          className={ENLACE}
          href="https://standards.ieee.org/products-programs/icap/ieee-certifaied/"
          target="_blank"
          rel="noopener noreferrer"
        >
          IEEE CertifAIed
        </a>{" "}
        assessor and a member of the{" "}
        <a
          className={ENLACE}
          href="https://oecd.ai/en/community/liliana-frenandez"
          target="_blank"
          rel="noopener noreferrer"
        >
          OECD group
        </a>{" "}
        on AI compute. She spent eight years on data and AI policy at Colombia’s{" "}
        <a
          className={ENLACE}
          href="https://www.dnp.gov.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          planning department
        </a>{" "}
        and joined the{" "}
        <a
          className={ENLACE}
          href="https://www.successif.org/womens-retreat"
          target="_blank"
          rel="noopener noreferrer"
        >
          Successif retreat
        </a>{" "}
        for women in AI safety.
      </>
    ),
  },
  {
    nombre: "Luis Cosio",
    rol: "Mentor and speaker",
    foto: "/aisc/mentores/luis-cosio.png",
    modalidad: "Remote",
    linkedin: "https://www.linkedin.com/in/luiscosio/",
    bio: (
      <>
        Member of the technical team at{" "}
        <a
          className={ENLACE}
          href="https://sl5.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Security Level 5
        </a>
        , an initiative that protects advanced AI systems from state
        adversaries. Co-author of the{" "}
        <a
          className={ENLACE}
          href="https://arxiv.org/abs/2605.08449"
          target="_blank"
          rel="noopener noreferrer"
        >
          SL5 standard
        </a>
        . He has also mentored at{" "}
        <a
          className={ENLACE}
          href="https://sparai.org/projects/sp26/recXdgQxof26exbLh/"
          target="_blank"
          rel="noopener noreferrer"
        >
          SPAR
        </a>{" "}
        and{" "}
        <a
          className={ENLACE}
          href="https://www.matsprogram.org/stream/thiergart-11"
          target="_blank"
          rel="noopener noreferrer"
        >
          MATS
        </a>{" "}
        on datacenter security projects.
      </>
    ),
  },
  {
    nombre: "Christian Urcuqui",
    rol: "Mentor and speaker",
    foto: "/aisc/mentores/christian-urcuqui.png",
    modalidad: "Remote",
    linkedin: "https://www.linkedin.com/in/christianurcuqui/",
    bio: (
      <>
        Cybersecurity and AI researcher at{" "}
        <a
          className={ENLACE}
          href="https://tryhackme.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          TryHackMe
        </a>
        . Lecturer at{" "}
        <a
          className={ENLACE}
          href="https://www.icesi.edu.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Universidad Icesi
        </a>{" "}
        and co-author of three{" "}
        <a
          className={ENLACE}
          href="https://www.icesi.edu.co/editorial/ciberseguridad-datos-caos/"
          target="_blank"
          rel="noopener noreferrer"
        >
          books
        </a>{" "}
        on cybersecurity. He published{" "}
        <a
          className={ENLACE}
          href="https://github.com/urcuqui/AgentBreak"
          target="_blank"
          rel="noopener noreferrer"
        >
          AgentBreak
        </a>
        , an indirect prompt injection lab for LLM systems.
      </>
    ),
  },
  {
    nombre: "Manuela Chacón",
    rol: "Speaker",
    foto: "/aisc/mentores/manuela-chacon.png",
    modalidad: "Remote",
    linkedin:
      "https://www.linkedin.com/in/manuela-viviana-chac%C3%B3n-chamorro-04b0621bb/",
    bio: (
      <>
        Engineering PhD candidate at{" "}
        <a
          className={ENLACE}
          href="https://uniandes.edu.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Universidad de los Andes
        </a>{" "}
        and a{" "}
        <a
          className={ENLACE}
          href="https://ingenieria.uniandes.edu.co/es/noticias/ganadores-becas-deepmind-cinfonia"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google DeepMind scholar
        </a>
        . First author of an{" "}
        <a
          className={ENLACE}
          href="https://ieeexplore.ieee.org/document/10988739/"
          target="_blank"
          rel="noopener noreferrer"
        >
          IEEE paper
        </a>{" "}
        on cooperative resilience in multi-agent systems; in 2025 she took part
        in the{" "}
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
    rol: "Mentor and speaker",
    foto: "/aisc/mentores/leidy-aldana.png",
    modalidad: "In Bogotá",
    linkedin: "https://www.linkedin.com/in/l-aldana/",
    bio: (
      <>
        Adversarial machine learning researcher at{" "}
        <a
          className={ENLACE}
          href="https://repositorio.unal.edu.co/handle/unal/89285"
          target="_blank"
          rel="noopener noreferrer"
        >
          Universidad Nacional
        </a>
        . She broke four Android malware detectors with ten evasion attacks and
        built a filter that catches them, with public{" "}
        <a
          className={ENLACE}
          href="https://www.kaggle.com/datasets/l7032681/static-and-dynamic-features-adv"
          target="_blank"
          rel="noopener noreferrer"
        >
          data
        </a>{" "}
        and{" "}
        <a
          className={ENLACE}
          href="https://github.com/leidy-m/Adversarial-ML-Android-Malware"
          target="_blank"
          rel="noopener noreferrer"
        >
          code
        </a>
        .
      </>
    ),
  },
  {
    nombre: "Gerson Quintero",
    rol: "Speaker",
    foto: "/aisc/mentores/gerson-quintero.png",
    modalidad: "In Bogotá",
    linkedin:
      "https://www.linkedin.com/in/gerson-david-quintero-rodriguez-2b7b9a18/",
    bio: (
      <>
        Professor of{" "}
        <a
          className={ENLACE}
          href="https://www.escuelaing.edu.co/es/programas/curso-gestion-de-incidentes-y-forensia-digitall/"
          target="_blank"
          rel="noopener noreferrer"
        >
          incident management and digital forensics
        </a>{" "}
        at{" "}
        <a
          className={ENLACE}
          href="https://www.escuelaing.edu.co/es/personal/gerson-david-quintero-rodriguez/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Escuela Colombiana de Ingeniería
        </a>
        . He ran the cybersecurity strategy and architecture of{" "}
        <a
          className={ENLACE}
          href="https://agata.gov.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ágata
        </a>
        , Bogotá&apos;s data analytics agency.
      </>
    ),
  },
  {
    nombre: "Robert Gómez",
    rol: "Mentor",
    foto: "/aisc/mentores/robert-gomez.png",
    modalidad: "In Bogotá",
    linkedin: "https://www.linkedin.com/in/robert-gomez-6361571b6/",
    bio: (
      <>
        CTO of{" "}
        <a
          className={ENLACE}
          href="https://www.aimedic.com.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          AIMEDIC
        </a>
        , which brings generative AI to clinics and hospitals. Co-author of a{" "}
        <a
          className={ENLACE}
          href="https://unal.edu.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Universidad Nacional
        </a>{" "}
        study on health assistants for teenagers and researches tax loopholes
        with{" "}
        <a
          className={ENLACE}
          href="https://www.mit.edu/"
          target="_blank"
          rel="noopener noreferrer"
        >
          MIT
        </a>{" "}
        at{" "}
        <a
          className={ENLACE}
          href="https://socampoq.github.io/LoopholeCheck.github.io/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LoopholeCheck
        </a>
        .
      </>
    ),
  },
  {
    nombre: "Juan Cortés",
    rol: "Mentor",
    foto: "/aisc/mentores/juan-cortes.png",
    modalidad: "In Bogotá",
    linkedin: "https://www.linkedin.com/in/jcortesj/",
    bio: (
      <>
        A{" "}
        <a
          className={ENLACE}
          href="https://velezreyesmas.com/proyectos/tech-fellowship/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Tech Fellowship
        </a>{" "}
        fellow at vélezreyes+ and a software developer who worked at{" "}
        <a
          className={ENLACE}
          href="https://habi.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Habi
        </a>
        . Co-author, in the journal{" "}
        <a
          className={ENLACE}
          href="https://revistas.udistrital.edu.co/index.php/Tecnura/article/view/23438"
          target="_blank"
          rel="noopener noreferrer"
        >
          Tecnura
        </a>
        , of a study on adversarial machine learning for the cybersecurity of AI
        in Colombia.
      </>
    ),
  },
  {
    nombre: "María Lorena Flórez",
    rol: "Speaker",
    foto: "/aisc/mentores/maria-lorena-florez-v4.png",
    modalidad: "Remote",
    linkedin: "https://www.linkedin.com/in/maria-lorena-florez-rojas/",
    bio: (
      <>
        Professor of technology law at{" "}
        <a
          className={ENLACE}
          href="https://www.rug.nl/staff/m.l.florez.rojas/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Groningen
        </a>
        , algorithmic governance editor at{" "}
        <a
          className={ENLACE}
          href="https://www.cambridge.org/core/journals/data-and-policy/information/about-this-journal/editorial-board"
          target="_blank"
          rel="noopener noreferrer"
        >
          Data &amp; Policy
        </a>{" "}
        and a{" "}
        <a
          className={ENLACE}
          href="https://www.unesco.org/en/artificial-intelligence/rule-law/network-experts"
          target="_blank"
          rel="noopener noreferrer"
        >
          UNESCO
        </a>{" "}
        expert on AI and the rule of law. She has{" "}
        <a
          className={ENLACE}
          href="https://journals.openedition.org/revestudsoc/59583"
          target="_blank"
          rel="noopener noreferrer"
        >
          written
        </a>{" "}
        on algocracy in the courts and how it erodes trust in the justice
        system.
      </>
    ),
  },
  {
    nombre: "Roberto García Alonso",
    rol: "Speaker",
    foto: "/aisc/mentores/roberto-garcia.png",
    modalidad: "Remote",
    linkedin: "https://www.linkedin.com/in/roberto-garcia-alonso/",
    bio: (
      <>
        Professor at{" "}
        <a
          className={ENLACE}
          href="https://pure.unisabana.edu.co/en/persons/roberto-garcia-alonso-2/"
          target="_blank"
          rel="noopener noreferrer"
        >
          La Sabana
        </a>{" "}
        and researcher at{" "}
        <a
          className={ENLACE}
          href="https://www.usal.es/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Salamanca
        </a>
        . He runs the Colombian side of{" "}
        <a
          className={ENLACE}
          href="https://nato.usal.es/"
          target="_blank"
          rel="noopener noreferrer"
        >
          NATO&apos;s project
        </a>{" "}
        on transatlantic cooperation in AI supervision and analysed the{" "}
        <a
          className={ENLACE}
          href="https://periodicos.unb.br/index.php/RDET/article/view/48974"
          target="_blank"
          rel="noopener noreferrer"
        >
          ethics
        </a>{" "}
        of Colombia&apos;s AI policy.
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
    rotulo: "Technical profiles",
    body: "Engineering, data science or information security. The containment and incident analysis tracks involve coding across the whole weekend.",
  },
  {
    rotulo: "Law, public policy and journalism",
    body: "The regulation and communication tracks involve writing and reading documentation. No coding required.",
  },
  {
    rotulo: "People who already respond to incidents",
    body: "Incident response is already a job in banking, health and other sectors. Here the incident happens inside a frontier lab, and the attacker is the model they were evaluating.",
  },
  {
    rotulo: "People coming to the topic for the first time",
    body: "You do not need to have read about AI safety. You come in through what you already know how to do, and you ask about the rest during the sprint.",
  },
];

const FAQ = [
  {
    q: "Can I apply if I have never worked in AI safety?",
    a: "Yes, and that is the case for a good share of the people who take part. The projects that turn out best usually mix someone who knows the field with someone who is very good at something else: writing, litigating, building infrastructure, reading a case file. What we do ask is that you can be there for the whole weekend.",
  },
  {
    q: "Do I need to know how to code?",
    a: "Not for every track. Regulation and communication involve writing and reading documentation. Containment and analysis do require coding, though teams usually mix profiles.",
  },
  {
    q: "Do I have to arrive with a team?",
    a: "No. Teams are one to five people and they form on Friday night, in the room and on Apart's Discord. Plenty of people arrive alone and leave with a team.",
  },
  {
    q: "What is the difference between applying here and taking part online?",
    a: "The sprint is the same one and the deliverable goes to the same place. Applying here is for the in-person hub in Bogotá, which has limited capacity and therefore a selection process. At the hub we cover meals, accommodation for people coming from another city, compute support and mentorship in the room. Taking part online with Apart has no selection and no cap.",
  },
  {
    q: "How long does the application take?",
    a: "About twenty minutes. We are not expecting a finished proposal; we want to see how you think about the problem.",
  },
  {
    q: "How much does it cost to take part?",
    a: "Nothing. Taking part is free, both here and online. At the hub we also cover the weekend's meals and accommodation for people coming from another city; the only thing on you is travel to Bogotá.",
  },
  {
    q: "Can I apply if I do not live in Bogotá?",
    a: "Yes. In the form you tell us where you would be coming from. We cover accommodation for people coming from another city; travel to Bogotá is on you.",
  },
];

const SECCION = "bg-aisc-cream";
const CONTENEDOR = "mx-auto w-full max-w-[1448px] px-8 md:px-16";
const HAIRLINE = "h-px w-full flex-none bg-aisc-forest-deep";
/* El encabezado de dos columnas de SASH: el titular a la izquierda, todo el
   texto a la derecha en una medida corta. */
const ENCABEZADO =
  "mt-5 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start lg:gap-6";
const COLUMNA = "flex min-w-0 flex-col gap-6";
const PROSA =
  "text-body md:text-body-lg flex max-w-[640px] flex-col gap-5 text-aisc-ink";
/* La tarjeta de contorno con la que SASH lista lo que recibe cada persona. */
const TARJETA =
  "flex min-h-[104px] flex-col gap-3 rounded-[8px] border border-aisc-forest/55 bg-aisc-cream p-5 md:min-h-[114px] md:p-6";
/* El recuadro del informe del incidente: bloque oscuro dentro de la seccion
   clara, para que se vea sin sacar a nadie del hilo. */
const AVISO =
  "flex flex-col gap-3 rounded-[8px] bg-aisc-forest-deep px-5 py-6 text-aisc-sand md:px-7 md:py-7";
const AVISO_ENLACE =
  "underline underline-offset-[3px] transition-colors hover:text-aisc-coral";
const PATRON = "/aisc/patterns/aisc-wash-lattice.svg";

export default function Hackathon() {
  const lang = "en" as const;
  return (
    <main lang="en" className={PAGE_SHELL}>
      <section className={HERO_SECTION}>
        <HeroHackathon className={HERO_FUGA_CLASS} />
        <SiteHeader active="/en/sprint" />
        <div className={HERO_INNER}>
          <div className="flex max-w-[860px] flex-col gap-5">
            <h1 className="text-display-1 md:text-display-1-lg text-balance text-aisc-sand">
              AI Incident Response Sprint
            </h1>
            <p className="text-body md:text-body-lg max-w-[680px] text-aisc-sand/90">
              A lab runs an evaluation, the model breaks out and attacks a third
              party. In this sprint, engineering, cybersecurity, public policy
              and journalism come together to build the response.
            </p>
            <p className="text-body-sm mt-1 w-fit text-aisc-sand/75">
              {CIERRE_TEXTO}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <a
                className={CTA_LINK_PRIMARY}
                href={APART_SPRINT_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Take part online with Apart
              </a>
              <a className={CTA_LINK} href="/sprint/guia-en-linea">
                Online guide, in Spanish
              </a>
              <a
                className={CTA_LINK}
                href={GRUPO_COMUNIDAD}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp group
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Los coorganizadores, en una banda de arena pegada al hero: solo las
          marcas, en una fila baja. El nombre de cada una va en el alt y en el
          title, que es lo que la lupa y el lector de pantalla necesitan. */}
      <section className="bg-aisc-sand">
        <div className={CONTENEDOR}>
          <div className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center sm:gap-10 md:py-7">
            <p className="text-kicker whitespace-nowrap text-aisc-muted sm:flex-none">
              Co-organising the hub in Bogotá
            </p>
            <ul className="flex flex-wrap items-center gap-x-12 gap-y-5 sm:ml-auto">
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
      </section>

      {/* Las tres cifras duras, en tarjetas oscuras pegadas al hero. */}
      <section className={`${SECCION} pt-9 pb-10 md:pt-10 md:pb-12`}>
        <div className={CONTENEDOR}>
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

      {/* Como en el Defensive Acceleration Hackathon: los proyectos
          primero y el resto de la página repartido en pestañas. */}
      <PestanasEvento
        etiqueta="Sprint sections"
        fondo="cream"
        inicial="proyectos"
        tabs={[
          {
            id: "proyectos",
            label: "Projects",
            contenido: (
              <>
                <section className={SECCION}>
                  <div className="mx-auto w-full max-w-[1240px] px-4 py-12 md:px-8 md:py-16">
                    <ListaConBuscador
                      proyectos={tarjetasDe(EVENTOS.sprint, lang)}
                      ruta={EVENTOS.sprint.proyectos[lang]}
                      lang={lang}
                    />
                  </div>
                </section>
              </>
            ),
          },
          {
            id: "resumen",
            label: "Summary",
            anclas: ["que-es", "quien"],
            contenido: (
              <>
                <section className={`${SECCION} py-12 md:py-14`}>
                  <div className={CONTENEDOR}>
                    {/* De qué se trata */}
                    <section id="que-es" className="flex flex-col gap-5">
                      <div aria-hidden="true" className={HAIRLINE} />
                      <div className="mt-5 flex flex-col gap-6">
                        <h2 className="text-display-2 md:text-display-2-lg break-words">
                          What this is about
                        </h2>
                        <div className="text-body md:text-body-lg flex flex-col gap-5 text-aisc-ink">
                          <p>
                            There are already documented cases in which an AI system
                            attacked a third party on its own. In July 2026, models that a
                            frontier lab was evaluating broke out of their test
                            environment and chained failures until they reached Hugging
                            Face&apos;s production infrastructure. It was reported by{" "}
                            <a
                              className={ENLACE}
                              href="https://openai.com/index/hugging-face-model-evaluation-security-incident/"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              OpenAI
                            </a>{" "}
                            and by{" "}
                            <a
                              className={ENLACE}
                              href="https://huggingface.co/blog/security-incident-july-2026"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Hugging Face
                            </a>{" "}
                            separately. No law obliged them to do it.
                          </p>
                          <div className={AVISO}>
                            <p className="text-kicker text-aisc-sand/60">
                              August 26, 2026
                            </p>
                            <h3 className="text-display-4 break-words">
                              The incident report is out
                            </h3>
                            <p className="text-body-sm md:text-body text-aisc-sand">
                              OpenAI published its{" "}
                              <a
                                className={AVISO_ENLACE}
                                href="https://cdn.openai.com/pdf/67869394-cb91-4c12-888c-5cbd85c7814c/OpenAI-Hugging-Face%20Incident-Technical-Report.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                technical report
                              </a>{" "}
                              and a{" "}
                              <a
                                className={AVISO_ENLACE}
                                href="https://openai.com/index/hugging-face-incident-and-the-road-ahead/"
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                note that summarizes it
                              </a>
                              . They reconstruct what the models did, explain why the
                              guardrails meant to hold them failed and set out what is
                              changing so it does not happen again.{" "}
                              <a
                                className={AVISO_ENLACE}
                                href="https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/"
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                METR and Redwood Research
                              </a>{" "}
                              reviewed the case on their own and published their own
                              report the same day. This is the reading to arrive at the
                              sprint with.
                            </p>
                          </div>
                          <p>
                            When something like that happens, almost nobody has the
                            procedure to hand: it is not written down how to contain it,
                            nor how to reconstruct what failed, nor what a regulator can
                            demand of the lab, nor how to tell the story without
                            exaggerating or playing it down. It is a gap OpenAI has just
                            acknowledged out loud: on 5 September 2026 it{" "}
                            <a
                              className={ENLACE}
                              href="https://x.com/OpenAI/status/2096133504417616165"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              said
                            </a>{" "}
                            that there is still no clear standard for reporting
                            misalignment incidents, that it is past time to define one,
                            and that it is working on a framework to do so.
                          </p>
                          <p>
                            The sprint exists to fill that gap with concrete pieces. Five
                            tracks run in parallel over one weekend. Each team delivers
                            something someone else can use: a standard, a test bench, a
                            questionnaire for a regulator, a tabletop exercise. The work
                            is then graded by judges who were not in the room. Feedback
                            arrives in writing and the report is published under your
                            name.{" "}
                            <a
                              className={ENLACE}
                              href="https://apartresearch.com"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Apart Research
                            </a>{" "}
                            and{" "}
                            <a
                              className={ENLACE}
                              href="https://www.securite-ia.fr"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              CeSIA
                            </a>{" "}
                            convene the sprint worldwide; we open the in-person hub in
                            Bogotá.
                          </p>
                        </div>
                      </div>
                    </section>
                  </div>
                </section>

                {/* Quién puede aplicar: banda oscura, para que la página respire entre
                    tanto papel crema y para que los cuatro perfiles no queden en viñetas. */}
                <section
                  id="quien"
                  className="relative overflow-hidden bg-aisc-forest-deep py-14 text-aisc-sand md:py-16"
                >
                  <img
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    width="1697"
                    height="995"
                    decoding="async"
                    className={CTA_PATTERN_TOP}
                    style={{ color: "transparent" }}
                    src={PATRON}
                  />
                  <div className={`${CONTENEDOR} relative z-10`}>
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start lg:gap-6">
                      <h2 className="text-display-2 md:text-display-2-lg break-words">
                        Who can apply?
                      </h2>
                      <div className="flex max-w-[640px] flex-col gap-4">
                        <p className="text-body md:text-body-lg text-aisc-sand/90">
                          No previous experience in AI safety is required, and no specific
                          degree. You do need to be there for the whole weekend and arrive
                          with an idea of what you want to work on.
                        </p>
                      </div>
                    </div>
                    <ul className="mt-12 grid grid-cols-1 gap-x-10 md:mt-14 lg:mt-16 lg:grid-cols-2">
                      {PERFILES.map((p) => (
                        <li
                          className="flex flex-col gap-1.5 border-t border-aisc-sand/25 py-6"
                          key={p.rotulo}
                        >
                          <h3 className="text-display-4 md:text-display-4-lg text-balance">
                            {p.rotulo}
                          </h3>
                          <p className="text-body-sm text-aisc-sand/75">{p.body}</p>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-10 flex flex-wrap items-center gap-3">
                      <a
                        className={CTA_LINK_PRIMARY}
                        href={APART_SPRINT_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Take part online with Apart
                      </a>
                      <span className="text-body-sm text-aisc-sand/70">
                        {CIERRE_TEXTO}
                      </span>
                    </div>
                  </div>
                </section>
              </>
            ),
          },
          {
            id: "tracks",
            label: "Tracks",
            anclas: ["tracks", "bogota"],
            contenido: (
              <>
                {/* Los cinco frentes */}
                <section id="tracks" className={`${SECCION} py-12 md:py-14`}>
                  <div className={CONTENEDOR}>
                    <div aria-hidden="true" className={HAIRLINE} />
                    <div className={ENCABEZADO}>
                      <h2 className="text-display-2 md:text-display-2-lg break-words">
                        The five tracks
                      </h2>
                      <div className={COLUMNA}>
                        <p className="text-body md:text-body-lg max-w-[640px] text-aisc-ink">
                          Each team picks one. In the form you tell us which one interests
                          you. Apart explains each track in more detail in{" "}
                          <a
                            className={ENLACE}
                            href={APART_SPRINT_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            the sprint call
                          </a>
                          , where it also proposes concrete projects you can develop in
                          each one.
                        </p>
                      </div>
                    </div>
                    <ul className="mt-12 grid grid-cols-1 gap-3 md:mt-14 lg:mt-16 lg:grid-cols-3">
                      {TRACKS.map((t, i) => (
                        <li className="flex" key={t.id}>
                          <article className="flex min-h-[180px] w-full flex-col gap-3 rounded-[8px] border border-aisc-forest/55 bg-aisc-cream p-6 md:min-h-[200px] md:p-7">
                            <span
                              className="text-display-4 tabular-nums text-aisc-coral"
                              aria-hidden="true"
                            >
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <h3 className="text-display-4 md:text-display-4-lg text-balance">
                              {t.titulo}
                            </h3>
                            <p className="text-body-sm text-aisc-ink">{t.body}</p>
                          </article>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>

                {/* El hub en Bogotá */}
                <section id="bogota" className={`${SECCION} py-12 md:py-14`}>
                  <div className={CONTENEDOR}>
                    <div aria-hidden="true" className={HAIRLINE} />
                    <div className={ENCABEZADO}>
                      <h2 className="text-display-2 md:text-display-2-lg break-words">
                        What you find in Bogotá
                      </h2>
                      <div className={COLUMNA}>
                        <div className={PROSA}>
                          <p>
                            Working a whole weekend is easier in company than alone at
                            home. That is why we open a room in Bogotá, from Friday to
                            Sunday. Taking part costs nothing: selection exists because
                            the room has a capacity, not because there is a price.
                          </p>
                          <p>
                            The room is in Chicó, in the north of the city. We send the
                            exact address by email to whoever is selected.
                          </p>
                        </div>
                      </div>
                    </div>
                    <ul className="mt-12 grid grid-cols-1 gap-3 md:mt-14 lg:mt-16 lg:grid-cols-3">
                      {HUB.map((h) => (
                        <li className="flex w-full" key={h.titulo}>
                          <article className={`${TARJETA} w-full`}>
                            <h3 className="text-display-4 text-balance">{h.titulo}</h3>
                            <p className="text-body-sm text-aisc-muted">{h.body}</p>
                          </article>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </>
            ),
          },
          {
            id: "mentores",
            label: "Mentors",
            contenido: (
              <>
                {/* Mentoría */}
                <section id="mentores" className={`${SECCION} py-12 md:py-14`}>
                  <div className={CONTENEDOR}>
                    <div aria-hidden="true" className={HAIRLINE} />
                    <div className={ENCABEZADO}>
                      <h2 className="text-display-2 md:text-display-2-lg break-words">
                        Mentors and speakers
                      </h2>
                      <div className={COLUMNA}>
                        <div className={PROSA}>
                          <p>
                            Over the weekend, people who work on the subjects of the five
                            tracks come through the room. Some open with a short talk.
                            Others sit down with the teams to support whatever they are
                            building. Each card says whether that person will be in the
                            room in Bogotá or joining remotely.
                          </p>
                        </div>
                      </div>
                    </div>
                    <ul className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-8 md:mt-14 lg:mt-16">
                      {/* Con un roster impar, las filas de 2 (movil) y de 3 (sm)
                          dejarian a la ultima persona sola; las ultimas tarjetas se
                          encogen para cerrar en una fila de 3 o de 4. En lg van de a 5. */}
                      {MENTORES_ORDENADOS.map((m, i) => (
                        <li
                          className={`flex flex-col gap-3 ${
                            MENTORES_ORDENADOS.length % 2 === 1 &&
                            i >= MENTORES_ORDENADOS.length - 3
                              ? "w-[calc((100%_-_3rem)/3)]"
                              : "w-[calc((100%_-_1.5rem)/2)]"
                          } ${
                            MENTORES_ORDENADOS.length % 3 === 1 &&
                            i >= MENTORES_ORDENADOS.length - 4
                              ? "sm:w-[calc((100%_-_4.5rem)/4)]"
                              : "sm:w-[calc((100%_-_3rem)/3)]"
                          } lg:w-[calc((100%_-_6rem)/5)]`}
                          key={m.nombre}
                        >
                          <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[8px] bg-aisc-sand">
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
                                className="text-display-2 md:text-display-2-lg text-aisc-forest/45"
                                aria-hidden="true"
                              >
                                {iniciales(m.nombre)}
                              </span>
                            )}
                          </div>
                          <div className="flex flex-col gap-0.5">
                            <span className="text-display-4 font-semibold text-aisc-forest">
                              {m.linkedin ? (
                                <a
                                  className="underline decoration-aisc-forest/30 underline-offset-4 transition-colors hover:text-aisc-coral hover:decoration-aisc-coral"
                                  href={m.linkedin}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {m.nombre}
                                </a>
                              ) : (
                                m.nombre
                              )}
                            </span>
                            <span className="text-body-sm text-aisc-muted">
                              {m.rol}
                              <span aria-hidden="true"> · </span>
                              <span className="text-aisc-forest/70">{m.modalidad}</span>
                            </span>
                            {m.bio ? (
                              <p className="text-body-sm mt-2 text-aisc-ink">{m.bio}</p>
                            ) : null}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </>
            ),
          },
          {
            id: "premios",
            label: "Prizes",
            contenido: (
              <>
                {/* Premios */}
                <section id="premios" className={`${SECCION} py-12 md:py-14`}>
                  <div className={CONTENEDOR}>
                    <div aria-hidden="true" className={HAIRLINE} />
                    <div className={ENCABEZADO}>
                      <h2 className="text-display-2 md:text-display-2-lg break-words">
                        Prizes and what happens next
                      </h2>
                      <div className={COLUMNA}>
                        <div className={PROSA}>
                          <p>
                            Apart splits USD 2,000 among the top five places across the
                            whole sprint. The judges evaluate the projects the following
                            week and the grading is blind: they do not know where each
                            team comes from.
                          </p>
                          <p>
                            Beyond the prize, the teams with the best results go on the
                            fast track for{" "}
                            <a
                              className={ENLACE}
                              href={APART_FELLOWSHIP_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Apart&apos;s research fellowship
                            </a>{" "}
                            and stay connected to mentors in the field. Every report is
                            published in full, with the names of its authors.
                          </p>
                        </div>
                      </div>
                    </div>
                    {/* La escalera de premios: el primer puesto lleno, los otros cuatro de
                        contorno, con la cifra como lo primero que se ve. */}
                    <ul className="mt-12 grid grid-cols-2 gap-3 md:mt-14 lg:mt-16 lg:grid-cols-5">
                      {PREMIOS.map((p, i) => (
                        <li className="flex" key={p.puesto}>
                          <article
                            className={`flex min-h-[150px] w-full flex-col justify-between rounded-[8px] p-5 md:min-h-[172px] md:p-6 ${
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
                                className={`text-display-2 md:text-display-2-lg tabular-nums ${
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
                  </div>
                </section>
              </>
            ),
          },
          {
            id: "organizan",
            label: "Organizers",
            contenido: (
              <>
                {/* Quién convoca y quién financia */}
                <section id="organizan" className={`${SECCION} py-12 md:py-14`}>
                  <div className={CONTENEDOR}>
                    <div aria-hidden="true" className={HAIRLINE} />
                    <div className={ENCABEZADO}>
                      <h2 className="text-display-2 md:text-display-2-lg break-words">
                        Who is behind it?
                      </h2>
                      <div className={COLUMNA}>
                        <p className="text-body md:text-body-lg max-w-[640px] text-aisc-ink">
                          <a
                            className={ENLACE}
                            href="https://apartresearch.com"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Apart Research
                          </a>{" "}
                          and{" "}
                          <a
                            className={ENLACE}
                            href="https://www.securite-ia.fr"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            CeSIA
                          </a>{" "}
                          convene the sprint worldwide. We open the in-person hub in
                          Bogotá, and these are the organisations that make it possible.
                        </p>
                      </div>
                    </div>
                    {GRUPOS.map((g) => (
                      <div className="mt-12 flex flex-col gap-5 md:mt-14" key={g.rotulo}>
                        <h3 className="text-kicker text-aisc-muted">{g.rotulo}</h3>
                        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                          {g.orgs.map((o) => (
                            <li className="flex" key={o.name}>
                              <a
                                className="flex min-h-[190px] w-full flex-col justify-between gap-8 rounded-[8px] border border-aisc-forest/55 bg-aisc-cream p-6 transition-colors hover:bg-aisc-sand md:p-7"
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
                                <span className="flex flex-col gap-2">
                                  <span className="text-display-4 md:text-display-4-lg text-balance">
                                    {o.name}
                                  </span>
                                  <span className="text-body-sm text-aisc-ink">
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
              </>
            ),
          },
          {
            id: "preguntas",
            label: "FAQ",
            contenido: (
              <>
                {/* Preguntas frecuentes */}
                <section id="preguntas" className={`${SECCION} py-12 md:py-14`}>
                  <div className={CONTENEDOR}>
                    <div aria-hidden="true" className={HAIRLINE} />
                    <div className="mt-5 flex flex-col gap-8">
                      <h2 className="text-display-2 md:text-display-2-lg break-words">
                        Frequently asked questions
                      </h2>
                      <ul className="flex flex-col">
                        {FAQ.map((f) => (
                          <li key={f.q}>
                            <details className="group border-t border-aisc-ink/20">
                              <summary className="text-display-4 md:text-display-4-lg flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 transition-colors hover:text-aisc-forest [&::-webkit-details-marker]:hidden">
                                <span className="text-balance">{f.q}</span>
                                <span
                                  aria-hidden="true"
                                  className="shrink-0 text-aisc-coral transition-transform group-open:rotate-45"
                                >
                                  +
                                </span>
                              </summary>
                              <p className="text-body-sm max-w-[860px] pb-5 text-aisc-muted">
                                {f.a}
                              </p>
                            </details>
                          </li>
                        ))}
                      </ul>
                      <div
                        aria-hidden="true"
                        className="h-px w-full flex-none bg-aisc-ink/20"
                      />
                    </div>
                  </div>
                </section>
              </>
            ),
          },
        ]}
      />

      {/* El cierre: panel alto y centrado, como el de SASH */}
      <section className="bg-aisc-cream px-6">
        <div className="mx-auto w-full max-w-[1400px] py-12 md:py-14 lg:py-16">
          <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-[var(--radius)] bg-aisc-forest-deep px-6 py-16 text-center text-aisc-sand md:py-20">
            <img
              alt=""
              aria-hidden="true"
              loading="lazy"
              width="1697"
              height="995"
              decoding="async"
              className={CTA_PATTERN_TOP}
              style={{ color: "transparent" }}
              src={PATRON}
            />
            <img
              alt=""
              aria-hidden="true"
              loading="lazy"
              width="1697"
              height="995"
              decoding="async"
              className={CTA_PATTERN_BOTTOM}
              style={{ color: "transparent" }}
              src={PATRON}
            />
            <div className="relative z-10 flex w-full max-w-[760px] flex-col items-center gap-6">
              <span className="text-body-sm text-aisc-sand/70">
                {CIERRE_TEXTO}
              </span>
              <h2 className="text-display-2 md:text-display-2-lg text-balance">
                Take part in the sprint
              </h2>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                <a
                  className={CTA_LINK_PRIMARY}
                  href={APART_SPRINT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Register with Apart
                </a>
                <a className={CTA_LINK} href="/sprint/guia-en-linea">
                  Online guide, in Spanish
                </a>
                <a
                  className={CTA_LINK}
                  href={GRUPO_COMUNIDAD}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp group
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter idioma="en" />
    </main>
  );
}
