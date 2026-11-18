import type { Metadata } from "next";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import Link from "next/link";
import { FondoBinario } from "@/components/defacc-page";
import { CTA_LINK, CTA_LINK_PRIMARY, PAGE_SHELL } from "@/components/ui";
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
  const lang = "en" as const;
  const total = EVENTOS.sprint.filas.length;
  return (
    <main lang="en" className={PAGE_SHELL}>
      <section className="relative overflow-hidden bg-aisc-forest-deep text-aisc-sand">
        <FondoBinario />
        <SiteHeader active="/en/sprint" />
        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 pt-28 pb-12 sm:px-8 md:pt-36 md:pb-16">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-display-1 md:text-display-1-lg text-balance text-aisc-sand">
              AI Incident Response Sprint
            </h1>
            <p className="text-body md:text-body-lg mt-8 max-w-[720px] text-aisc-sand/90">
              A lab runs an evaluation, the model breaks out and attacks a third
              party. In this sprint, engineering, cybersecurity, public policy
              and journalism come together to build the response.
            </p>
            <p className="text-body-sm mt-3 text-aisc-sand/75">{CIERRE_TEXTO}</p>
            <div className="mt-8 flex w-full max-w-[360px] flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center [&>*]:justify-center">
              <Link className={CTA_LINK_PRIMARY} href={`${EVENTOS.sprint.inicio[lang]}#proyectos`}>
                See the {total} projects
              </Link>
              <a
                className={CTA_LINK}
                href={`${EVENTOS.sprint.apart}#entries`}
                target="_blank"
                rel="noopener noreferrer"
              >
                See all projects on Apart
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
              <span className={KICKER}>Organized by</span>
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
              <span className={KICKER}>Co-organising the hub in Bogotá</span>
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
        etiqueta="Sprint sections"
        fondo="cream"
        inicial="proyectos"
        tabs={[
          {
            id: "proyectos",
            label: "Projects",
            contenido: (
              <section className={CUERPO}>
                <div className="mx-auto w-full max-w-[1240px] px-4 py-12 md:px-8 md:py-16">
                  <div className="mb-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-body-sm max-w-[620px] text-aisc-muted">
                      These are the projects from our community. The full list for
                      the sprint, with teams from around the world, is on Apart.
                    </p>
                    <a
                      className={CTA_LINK}
                      href={`${EVENTOS.sprint.apart}#entries`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      See all projects on Apart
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
            label: "Summary",
            anclas: ["que-es", "quien"],
            contenido: (
              <section className={CUERPO}>
                <div className={COLUMNA}>
                  <div className="space-y-12">
                    <section id="que-es" className="scroll-mt-40">
                      <h2 className={H2}>What this is about</h2>
                      <div className={PROSA}>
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
                      </div>

                      <div className={`${RECUADRO} mt-8`}>
                        <p className="text-kicker font-bold text-aisc-coral">
                          August 26, 2026
                        </p>
                        <h3 className="text-display-3 mt-1 text-aisc-forest">
                          The incident report is out
                        </h3>
                        <p className="text-body mt-3 text-aisc-ink/85">
                          OpenAI published its{" "}
                          <a
                            className={ENLACE}
                            href="https://cdn.openai.com/pdf/67869394-cb91-4c12-888c-5cbd85c7814c/OpenAI-Hugging-Face%20Incident-Technical-Report.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            technical report
                          </a>{" "}
                          and a{" "}
                          <a
                            className={ENLACE}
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
                            className={ENLACE}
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

                      <div className={`${PROSA} mt-8`}>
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
                    </section>

                    <section id="quien" className={`${SUBSECCION} scroll-mt-40`}>
                      <h2 className={H2}>Who can apply?</h2>
                      <div className={PROSA}>
                        <p>
                          No previous experience in AI safety is required, and no specific
                          degree. You do need to be there for the whole weekend and arrive
                          with an idea of what you want to work on.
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
                        Take part in the sprint
                      </h3>
                      <p className="text-body-sm mt-2 text-aisc-ink/80">{CIERRE_TEXTO}</p>
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <a
                          className={CTA_LINK_PRIMARY}
                          href={APART_SPRINT_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Take part online with Apart
                        </a>
                        <Link className={CTA_LINK} href="/sprint/guia-en-linea">
                          Online guide, in Spanish
                        </Link>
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
                      <h2 className={H2}>The five tracks</h2>
                      <div className={PROSA}>
                        <p>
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
                      <h2 className={H2}>What you find in Bogotá</h2>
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
            label: "Mentors",
            contenido: (
              <section className={CUERPO}>
                <div className={COLUMNA}>
                  <section id="mentores" className="scroll-mt-40">
                    <h2 className={H2}>Mentors and speakers</h2>
                    <div className={PROSA}>
                      <p>
                        Over the weekend, people who work on the subjects of the five
                        tracks come through the room. Some open with a short talk.
                        Others sit down with the teams to support whatever they are
                        building. Each card says whether that person will be in the
                        room in Bogotá or joining remotely.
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
            label: "Prizes",
            contenido: (
              <section className={CUERPO}>
                <div className={COLUMNA}>
                  <section id="premios" className="scroll-mt-40">
                    <h2 className={H2}>Prizes and what happens next</h2>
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
            label: "Organizers",
            contenido: (
              <section className={CUERPO}>
                <div className={COLUMNA}>
                  <section id="organizan" className="scroll-mt-40">
                    <h2 className={H2}>Who is behind it?</h2>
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
            label: "FAQ",
            contenido: (
              <section className={CUERPO}>
                <div className={COLUMNA}>
                  <section id="preguntas" className="scroll-mt-40">
                    <h2 className={H2}>Frequently asked questions</h2>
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
      <SiteFooter idioma="en" />
    </main>
  );
}
