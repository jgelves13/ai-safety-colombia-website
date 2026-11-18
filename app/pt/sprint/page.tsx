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

const CIERRE_TEXTO = CIERRE_TEXTO_IDIOMA.pt;

export const metadata: Metadata = {
  title: "AI Incident Response Sprint",
  description:
    "De 11 a 13 de setembro de 2026. Apart Research e CeSIA convocam o sprint sobre resposta a incidentes de IA. As inscrições para o hub de Bogotá já encerraram; você ainda pode participar on-line com a Apart e entrar no grupo de WhatsApp.",
  alternates: {
    canonical: "/pt/sprint",
    languages: alternativas("/pt/sprint"),
  },
};

const ENLACE =
  "text-aisc-forest underline underline-offset-[3px] transition-colors hover:text-aisc-forest-deep";

/* Los tres datos que alguien busca antes de leer nada más. Una cifra grande y
   una línea de apoyo, sin más: es lo que hace que se lean de un vistazo. */
const DATOS = [
  {
    valor: "11 a 13 de setembro",
    nota: "Um fim de semana, da sexta à tarde ao domingo à noite",
  },
  {
    valor: "Bogotá e on-line",
    nota: "Hub presencial no Chicó, Bogotá",
  },
  {
    valor: "USD 2.000 em prêmios",
    nota: "Cinco vencedores no mundo todo, que a Apart escolhe entre o sprint inteiro",
  },
];

/* Los cinco tracks son de Apart. La descripción resume lo que su convocatoria
   pide como entregable, no lo que a nosotros nos parece interesante. */
const TRACKS = [
  {
    id: "contencion",
    titulo: "Padrões de contenção",
    body: "Escrever o mínimo com que se deveria rodar uma avaliação em caixa de areia. Entra aqui quem puder propor uma matriz de controle por fase de ataque, ou empacotar mitigações de modo que um terceiro verifique que estão cumpridas.",
  },
  {
    id: "analisis",
    titulo: "Análise do incidente",
    body: "Reconstruir o que aconteceu e em que ponto o monitoramento falhou. Buscam-se perguntas que alguém possa resolver, revisões que se possam rodar amanhã e explicações causais que prevejam algo.",
  },
  {
    id: "regulacion",
    titulo: "Resposta regulatória",
    body: "Redigir pedidos de informação que um regulador possa usar quase sem editar, pôr à prova os sistemas de reporte que já existem e apontar as lacunas legais que eles deixam.",
  },
  {
    id: "comunicacion",
    titulo: "Estratégia de comunicação",
    body: "Auditar como a imprensa cobriu o incidente e montar o kit com que se comunica o próximo. Aqui pesa a ancoragem no registro do que de fato ocorreu.",
  },
  {
    id: "abierto",
    titulo: "Track aberto",
    body: "Qualquer outro ângulo do mesmo problema. A condição é a de sempre: um artefato que alguém possa usar e uma frase honesta sobre até onde vai o que ele demonstra.",
  },
];

/* Quién convoca el sprint y quién pone la plata del hub. Los logos viven en
   public/aisc/aliados/. */
/* Os três grupos de Bogotá que abrem o hub conosco. A mesma lista alimenta a
   tira que vai abaixo do hero e os cartões de «Quem está por trás?». */
const COORGANIZAN = [
  {
    name: "Young AI Leaders Bogotá",
    body: "Capítulo em Bogotá da rede Young AI Leaders, ligada à plataforma AI for Good da União Internacional de Telecomunicações. Reúne quem constrói e pesquisa IA na região.",
    logo: "/aisc/aliados/yail-v2.png",
    clase: "max-h-[60px] max-w-[110px]",
    ancho: 292,
    alto: 240,
    href: "https://www.youngaileadershub.org/",
  },
  {
    name: "Semillero de Modelos Generativos UNAL",
    body: "Grupo de pesquisa estudantil da Universidad Nacional. Trabalha em aprendizado profundo, modelos de difusão e processamento de linguagem natural, com vinte e dois repositórios públicos.",
    logo: "/aisc/aliados/simg-unal.png",
    clase: "max-h-[44px] max-w-[128px]",
    ancho: 240,
    alto: 240,
    href: "https://wsimg-un.vercel.app/",
  },
  {
    name: "IEEE Computer Society Uniandes",
    body: "Capítulo estudantil do IEEE na Universidad de los Andes. Faz oficinas técnicas, TechTalks e o congresso CONECS, e trabalha em inteligência artificial, cibersegurança e desenvolvimento de software.",
    logo: "/aisc/aliados/ieee-cs-uniandes.png",
    clase: "max-h-[44px] max-w-[128px]",
    ancho: 560,
    alto: 167,
    href: "https://www.instagram.com/csuniandes/",
  },
];

const GRUPOS = [
  {
    rotulo: "Organizam o sprint",
    orgs: [
      {
        name: "Apart Research",
        body: "Laboratório de pesquisa em segurança da IA. Convoca o sprint, define os cinco tracks, oferece os prêmios e publica os relatórios.",
        logo: "/aisc/aliados/apart.png",
        href: "https://apartresearch.com",
      },
      {
        name: "CeSIA",
        body: "Centro francês para a segurança da IA. Coorganiza o sprint e leva a reguladores europeus o material que sai dele.",
        logo: "/aisc/aliados/cesia.svg",
        href: "https://www.securite-ia.fr",
      },
    ],
  },
  {
    rotulo: "Coorganizam o hub em Bogotá",
    orgs: COORGANIZAN,
  },
  {
    rotulo: "Financiam o hub em Bogotá",
    orgs: [
      {
        name: "Apart Research",
        body: "Além de convocar o sprint, apoia os grupos que abrem um hub presencial durante o fim de semana.",
        logo: "/aisc/aliados/apart.png",
        href: "https://apartresearch.com",
      },
      {
        name: "BlueDot Impact",
        body: "Seus cursos gratuitos são a entrada padrão no campo. Com os Rapid Grants financiam trabalho concreto: USD 1,4 milhão concedidos no total e decisões em apenas três dias, em média.",
        logo: "/aisc/aliados/bluedot.png",
        href: "https://bluedot.org/grants/rapid",
      },
      {
        name: "Pathfinder Fellowship",
        body: "Bolsa da Kairos para quem constrói comunidades de segurança da IA. Contribui com mentoria e financiamento para suas atividades.",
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
    titulo: "Alimentação",
    body: "Cobrimos as refeições do fim de semana, para que as equipes não precisem sair da sala para resolver isso.",
  },
  {
    titulo: "Apoio para computação",
    body: "Até USD 50 por equipe para computação, APIs ou serviços que o projeto use. A equipe paga e o hub reembolsa mediante recibos, depois que o entregável estiver enviado à Apart.",
  },
  {
    titulo: "Mentoria na sala",
    body: "Gente que trabalha em resposta a incidentes, em segurança ofensiva e em regulação passa pelo hub durante o fim de semana.",
  },
  {
    titulo: "Sala e conectividade",
    body: "Espaço de trabalho durante todo o fim de semana, com mesas para equipes e com onde se conectar.",
  },
  {
    titulo: "Com quem montar equipe",
    body: "Na sexta à noite as equipes se formam na sala. Muita gente chega sozinha e sai com equipe.",
  },
  {
    titulo: "Vagas limitadas",
    body: "O hub tem lotação, então há processo de seleção. Você se inscreve pelo formulário e avisamos por e-mail.",
  },
];

/* Premios de Apart, tal como los publica su convocatoria. */
const PREMIOS = [
  { puesto: "Primeiro lugar", monto: "1.000" },
  { puesto: "Segundo lugar", monto: "500" },
  { puesto: "Terceiro lugar", monto: "300" },
  { puesto: "Quarto lugar", monto: "100" },
  { puesto: "Quinto lugar", monto: "100" },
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
        Engenheiro sênior de ML no{" "}
        <a
          className={ENLACE}
          href="https://about.google/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google
        </a>
        , onde treina modelos multimodais para a{" "}
        <a
          className={ENLACE}
          href="https://www.youtube.com/howyoutubeworks/our-commitments/managing-harmful-content/"
          target="_blank"
          rel="noopener noreferrer"
        >
          segurança do YouTube
        </a>
        . Em um{" "}
        <a
          className={ENLACE}
          href="https://bluedot.org/courses/technical-ai-safety-project"
          target="_blank"
          rel="noopener noreferrer"
        >
          sprint da BlueDot
        </a>
        , avaliou se os vetores de persona do Qwen2.5-7B detectam mudanças de
        caráter induzidas implicitamente.
      </>
    ),
  },
  {
    nombre: "Luis Montoya",
    rol: "Mentor e palestrante",
    foto: "/aisc/mentores/luis-montoya.png",
    modalidad: "Remoto",
    linkedin: "https://www.linkedin.com/in/luismmontoya/",
    bio: (
      <>
        Pesquisador de IA e bolsista da{" "}
        <a
          className={ENLACE}
          href="https://www.pivotal-research.org/fellowship"
          target="_blank"
          rel="noopener noreferrer"
        >
          Pivotal Research
        </a>
        . No{" "}
        <a
          className={ENLACE}
          href="https://www.matsprogram.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          MATS
        </a>
        , com{" "}
        <a
          className={ENLACE}
          href="https://www.matsprogram.org/mentor/neel"
          target="_blank"
          rel="noopener noreferrer"
        >
          Neel Nanda
        </a>
        , estudou se um modelo reconhece uma avaliação sem dizê-lo; publicou o
        trabalho no{" "}
        <a
          className={ENLACE}
          href="https://openreview.net/forum?id=zGmgeR0f4D"
          target="_blank"
          rel="noopener noreferrer"
        >
          workshop do ICML 2026
        </a>
        .
      </>
    ),
  },
  {
    nombre: "Camila Beltrán",
    rol: "Mentora e palestrante",
    foto: "/aisc/mentores/camila-beltran.png",
    modalidad: "Remoto",
    linkedin:
      "https://www.linkedin.com/in/camila-alejandra-beltran-reyes-ab288627a/",
    bio: (
      <>
        Consultora em governança de IA para várias organizações. Membro do grupo
        de especialistas da{" "}
        <a
          className={ENLACE}
          href="https://oecd.ai/en/about/network-of-experts"
          target="_blank"
          rel="noopener noreferrer"
        >
          OCDE
        </a>
        . Como Winter Fellow do{" "}
        <a
          className={ENLACE}
          href="https://www.governance.ai/"
          target="_blank"
          rel="noopener noreferrer"
        >
          GovAI
        </a>{" "}
        pesquisou a{" "}
        <a
          className={ENLACE}
          href="https://digital-strategy.ec.europa.eu/en/policies/contents-code-gpai"
          target="_blank"
          rel="noopener noreferrer"
        >
          regulação europeia
        </a>{" "}
        dos cenários de perda de controle.
      </>
    ),
  },
  {
    nombre: "Liliana Fernández",
    rol: "Mentora",
    foto: "/aisc/mentores/liliana-fernandez-v2.png",
    modalidad: "Em Bogotá",
    linkedin: "https://www.linkedin.com/in/lilianafernandezict4d/",
    bio: (
      <>
        Especialista em governança de IA, avaliadora autorizada do{" "}
        <a
          className={ENLACE}
          href="https://standards.ieee.org/products-programs/icap/ieee-certifaied/"
          target="_blank"
          rel="noopener noreferrer"
        >
          IEEE CertifAIed
        </a>{" "}
        e membro do{" "}
        <a
          className={ENLACE}
          href="https://oecd.ai/en/community/liliana-frenandez"
          target="_blank"
          rel="noopener noreferrer"
        >
          grupo da OCDE
        </a>{" "}
        sobre computação. Assessorou oito anos a política de dados e IA do{" "}
        <a
          className={ENLACE}
          href="https://www.dnp.gov.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          DNP
        </a>{" "}
        e foi ao{" "}
        <a
          className={ENLACE}
          href="https://www.successif.org/womens-retreat"
          target="_blank"
          rel="noopener noreferrer"
        >
          retiro da Successif
        </a>{" "}
        para mulheres em segurança de IA.
      </>
    ),
  },
  {
    nombre: "Luis Cosio",
    rol: "Mentor e palestrante",
    foto: "/aisc/mentores/luis-cosio.png",
    modalidad: "Remoto",
    linkedin: "https://www.linkedin.com/in/luiscosio/",
    bio: (
      <>
        Integrante da equipe técnica da{" "}
        <a
          className={ENLACE}
          href="https://sl5.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Security Level 5
        </a>
        , iniciativa que protege sistemas avançados de IA diante de adversários
        estatais. Coautor do{" "}
        <a
          className={ENLACE}
          href="https://arxiv.org/abs/2605.08449"
          target="_blank"
          rel="noopener noreferrer"
        >
          padrão SL5
        </a>
        . Também já foi mentor no{" "}
        <a
          className={ENLACE}
          href="https://sparai.org/projects/sp26/recXdgQxof26exbLh/"
          target="_blank"
          rel="noopener noreferrer"
        >
          SPAR
        </a>{" "}
        e no{" "}
        <a
          className={ENLACE}
          href="https://www.matsprogram.org/stream/thiergart-11"
          target="_blank"
          rel="noopener noreferrer"
        >
          MATS
        </a>{" "}
        em projetos sobre segurança de centros de dados.
      </>
    ),
  },
  {
    nombre: "Christian Urcuqui",
    rol: "Mentor e palestrante",
    foto: "/aisc/mentores/christian-urcuqui.png",
    modalidad: "Remoto",
    linkedin: "https://www.linkedin.com/in/christianurcuqui/",
    bio: (
      <>
        Pesquisador de cibersegurança e IA na{" "}
        <a
          className={ENLACE}
          href="https://tryhackme.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          TryHackMe
        </a>
        . Docente da{" "}
        <a
          className={ENLACE}
          href="https://www.icesi.edu.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Universidad Icesi
        </a>{" "}
        e coautor de três{" "}
        <a
          className={ENLACE}
          href="https://www.icesi.edu.co/editorial/ciberseguridad-datos-caos/"
          target="_blank"
          rel="noopener noreferrer"
        >
          livros
        </a>{" "}
        de cibersegurança. Publicou o{" "}
        <a
          className={ENLACE}
          href="https://github.com/urcuqui/AgentBreak"
          target="_blank"
          rel="noopener noreferrer"
        >
          AgentBreak
        </a>
        , um laboratório de injeção indireta de prompts em sistemas com LLM.
      </>
    ),
  },
  {
    nombre: "Manuela Chacón",
    rol: "Palestrante",
    foto: "/aisc/mentores/manuela-chacon.png",
    modalidad: "Remoto",
    linkedin:
      "https://www.linkedin.com/in/manuela-viviana-chac%C3%B3n-chamorro-04b0621bb/",
    bio: (
      <>
        Doutoranda em Engenharia na{" "}
        <a
          className={ENLACE}
          href="https://uniandes.edu.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Universidad de los Andes
        </a>{" "}
        e{" "}
        <a
          className={ENLACE}
          href="https://ingenieria.uniandes.edu.co/es/noticias/ganadores-becas-deepmind-cinfonia"
          target="_blank"
          rel="noopener noreferrer"
        >
          bolsista da Google DeepMind
        </a>
        . Primeira autora de um{" "}
        <a
          className={ENLACE}
          href="https://ieeexplore.ieee.org/document/10988739/"
          target="_blank"
          rel="noopener noreferrer"
        >
          artigo
        </a>{" "}
        da IEEE sobre resiliência cooperativa em sistemas multiagente; em 2025
        participou da{" "}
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
    rol: "Mentora e palestrante",
    foto: "/aisc/mentores/leidy-aldana.png",
    modalidad: "Em Bogotá",
    linkedin: "https://www.linkedin.com/in/l-aldana/",
    bio: (
      <>
        Pesquisadora de aprendizado de máquina adversário na{" "}
        <a
          className={ENLACE}
          href="https://repositorio.unal.edu.co/handle/unal/89285"
          target="_blank"
          rel="noopener noreferrer"
        >
          Universidad Nacional
        </a>
        . Vulnerou quatro detectores de malware para Android com dez ataques de
        evasão e propôs um filtro que os detecta, com{" "}
        <a
          className={ENLACE}
          href="https://www.kaggle.com/datasets/l7032681/static-and-dynamic-features-adv"
          target="_blank"
          rel="noopener noreferrer"
        >
          dados
        </a>{" "}
        e{" "}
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
    rol: "Palestrante",
    foto: "/aisc/mentores/gerson-quintero.png",
    modalidad: "Em Bogotá",
    linkedin:
      "https://www.linkedin.com/in/gerson-david-quintero-rodriguez-2b7b9a18/",
    bio: (
      <>
        Professor de{" "}
        <a
          className={ENLACE}
          href="https://www.escuelaing.edu.co/es/programas/curso-gestion-de-incidentes-y-forensia-digitall/"
          target="_blank"
          rel="noopener noreferrer"
        >
          gestão de incidentes e perícia digital
        </a>{" "}
        na{" "}
        <a
          className={ENLACE}
          href="https://www.escuelaing.edu.co/es/personal/gerson-david-quintero-rodriguez/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Escuela Colombiana de Ingeniería
        </a>
        . Foi gestor da estratégia e da arquitetura de cibersegurança da{" "}
        <a
          className={ENLACE}
          href="https://agata.gov.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ágata
        </a>
        , a agência de analítica de dados de Bogotá.
      </>
    ),
  },
  {
    nombre: "Robert Gómez",
    rol: "Mentor",
    foto: "/aisc/mentores/robert-gomez.png",
    modalidad: "Em Bogotá",
    linkedin: "https://www.linkedin.com/in/robert-gomez-6361571b6/",
    bio: (
      <>
        CTO da{" "}
        <a
          className={ENLACE}
          href="https://www.aimedic.com.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          AIMEDIC
        </a>
        , que leva IA generativa a clínicas e hospitais. Coautor de um estudo de
        assistentes de saúde para adolescentes na{" "}
        <a
          className={ENLACE}
          href="https://unal.edu.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Universidad Nacional
        </a>{" "}
        e pesquisa brechas tributárias no{" "}
        <a
          className={ENLACE}
          href="https://socampoq.github.io/LoopholeCheck.github.io/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LoopholeCheck
        </a>
        , com o{" "}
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
    modalidad: "Em Bogotá",
    linkedin: "https://www.linkedin.com/in/jcortesj/",
    bio: (
      <>
        Bolsista do{" "}
        <a
          className={ENLACE}
          href="https://velezreyesmas.com/proyectos/tech-fellowship/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Tech Fellowship
        </a>{" "}
        da vélezreyes+ e desenvolvedor de software com passagem pela{" "}
        <a
          className={ENLACE}
          href="https://habi.co/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Habi
        </a>
        . Coautor, na revista{" "}
        <a
          className={ENLACE}
          href="https://revistas.udistrital.edu.co/index.php/Tecnura/article/view/23438"
          target="_blank"
          rel="noopener noreferrer"
        >
          Tecnura
        </a>
        , de um estudo sobre aprendizado de máquina adversário para a
        cibersegurança da IA na Colômbia.
      </>
    ),
  },
  {
    nombre: "María Lorena Flórez",
    rol: "Palestrante",
    foto: "/aisc/mentores/maria-lorena-florez-v4.png",
    modalidad: "Remoto",
    linkedin: "https://www.linkedin.com/in/maria-lorena-florez-rojas/",
    bio: (
      <>
        Professora de direito e tecnologia em{" "}
        <a
          className={ENLACE}
          href="https://www.rug.nl/staff/m.l.florez.rojas/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Groningen
        </a>
        , editora de governança algorítmica da{" "}
        <a
          className={ENLACE}
          href="https://www.cambridge.org/core/journals/data-and-policy/information/about-this-journal/editorial-board"
          target="_blank"
          rel="noopener noreferrer"
        >
          Data &amp; Policy
        </a>{" "}
        e especialista da{" "}
        <a
          className={ENLACE}
          href="https://www.unesco.org/en/artificial-intelligence/rule-law/network-experts"
          target="_blank"
          rel="noopener noreferrer"
        >
          UNESCO
        </a>{" "}
        em IA e estado de direito.{" "}
        <a
          className={ENLACE}
          href="https://journals.openedition.org/revestudsoc/59583"
          target="_blank"
          rel="noopener noreferrer"
        >
          Escreveu
        </a>{" "}
        sobre a algocracia nos tribunais e como ela corrói a confiança na
        justiça.
      </>
    ),
  },
  {
    nombre: "Roberto García Alonso",
    rol: "Palestrante",
    foto: "/aisc/mentores/roberto-garcia.png",
    modalidad: "Remoto",
    linkedin: "https://www.linkedin.com/in/roberto-garcia-alonso/",
    bio: (
      <>
        Professor da{" "}
        <a
          className={ENLACE}
          href="https://pure.unisabana.edu.co/en/persons/roberto-garcia-alonso-2/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Universidad de La Sabana
        </a>{" "}
        e pesquisador da{" "}
        <a
          className={ENLACE}
          href="https://www.usal.es/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Universidad de Salamanca
        </a>
        . Dirige pela Colômbia o{" "}
        <a
          className={ENLACE}
          href="https://nato.usal.es/"
          target="_blank"
          rel="noopener noreferrer"
        >
          projeto da OTAN
        </a>{" "}
        sobre cooperação transatlântica em supervisão da IA e analisou o{" "}
        <a
          className={ENLACE}
          href="https://periodicos.unb.br/index.php/RDET/article/view/48974"
          target="_blank"
          rel="noopener noreferrer"
        >
          marco ético
        </a>{" "}
        da política colombiana de IA.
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
    rotulo: "Perfis técnicos",
    body: "Engenharia, ciência de dados ou segurança da informação. As frentes de contenção e análise do incidente se trabalham programando durante todo o fim de semana.",
  },
  {
    rotulo: "Direito, políticas públicas e jornalismo",
    body: "As frentes de regulação e comunicação se trabalham escrevendo e lendo documentação. Não é preciso programar.",
  },
  {
    rotulo: "Quem já responde a incidentes",
    body: "A resposta a incidentes já é um ofício em bancos, saúde e outros setores. Aqui o incidente acontece dentro de um laboratório de fronteira, e o atacante é o modelo que estavam avaliando.",
  },
  {
    rotulo: "Quem chega ao tema pela primeira vez",
    body: "Não é preciso ter lido sobre segurança da IA. Você entra pelo que já sabe fazer e pergunta o que faltar durante o sprint.",
  },
];

const FAQ = [
  {
    q: "Posso me inscrever se nunca trabalhei em segurança da IA?",
    a: "Sim, e é o caso de boa parte de quem participa. Os projetos que saem melhor costumam misturar alguém que conhece o campo com alguém que sabe fazer muito bem outra coisa: escrever, litigar, montar infraestrutura, ler um processo. O que pedimos é que você possa estar o fim de semana inteiro.",
  },
  {
    q: "Preciso saber programar?",
    a: "Não para todas as frentes. As de regulação e comunicação se trabalham escrevendo e lendo documentação. As de contenção e análise exigem programar, embora as equipes costumem misturar perfis.",
  },
  {
    q: "Tenho que chegar com equipe?",
    a: "Não. As equipes são de uma a cinco pessoas e se formam na sexta à noite, na sala e no Discord da Apart. Muita gente chega sozinha e sai com equipe.",
  },
  {
    q: "Qual é a diferença entre se inscrever aqui e participar on-line?",
    a: "O sprint é o mesmo e o entregável vai para o mesmo lugar. Inscrever-se aqui é para o hub presencial em Bogotá, que tem vagas limitadas e por isso tem seleção. No hub cobrimos alimentação, hospedagem para quem vier de outra cidade, apoio para computação e mentoria na sala. Participar on-line com a Apart não tem seleção nem limite de vagas.",
  },
  {
    q: "Quanto tempo leva a inscrição?",
    a: "Cerca de vinte minutos. Não esperamos uma proposta fechada; queremos ver como você pensa o problema.",
  },
  {
    q: "Quanto custa participar?",
    a: "Nada. Participar é grátis, aqui e on-line. No hub também cobrimos a alimentação do fim de semana e a hospedagem de quem vier de outra cidade; a única coisa por sua conta é o transporte até Bogotá.",
  },
  {
    q: "Posso me inscrever se não moro em Bogotá?",
    a: "Sim. No formulário você nos diz de onde viria. Cobrimos a hospedagem de quem vier de outra cidade; o transporte até Bogotá corre por sua conta.",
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
  const lang = "pt" as const;
  const total = EVENTOS.sprint.filas.length;
  return (
    <main lang="pt" className={PAGE_SHELL}>
      <section className="relative overflow-hidden bg-aisc-forest-deep text-aisc-sand">
        <FondoBinario />
        <SiteHeader active="/pt/sprint" />
        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 pt-28 pb-12 sm:px-8 md:pt-36 md:pb-16">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-display-1 md:text-display-1-lg text-balance text-aisc-sand">
              AI Incident Response Sprint
            </h1>
            <p className="text-body md:text-body-lg mt-8 max-w-[720px] text-aisc-sand/90">
              Um laboratório põe um modelo à prova, o modelo escapa e ataca um
              terceiro. Neste sprint, engenharia, cibersegurança, política
              pública e jornalismo se unem para construir a resposta.
            </p>
            <p className="text-body-sm mt-3 text-aisc-sand/75">{CIERRE_TEXTO}</p>
            <div className="mt-8 flex w-full max-w-[360px] flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center [&>*]:justify-center">
              <Link className={CTA_LINK_PRIMARY} href={`${EVENTOS.sprint.inicio[lang]}#proyectos`}>
                Ver os {total} projetos
              </Link>
              <a
                className={CTA_LINK}
                href={`${EVENTOS.sprint.apart}#entries`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver todos os projetos na Apart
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
              <span className={KICKER}>Organizam</span>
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
              <span className={KICKER}>Coorganizam o hub em Bogotá</span>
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
        etiqueta="Seções do sprint"
        fondo="cream"
        inicial="proyectos"
        tabs={[
          {
            id: "proyectos",
            label: "Projetos",
            contenido: (
              <section className={CUERPO}>
                <div className="mx-auto w-full max-w-[1240px] px-4 py-12 md:px-8 md:py-16">
                  <div className="mb-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-body-sm max-w-[620px] text-aisc-muted">
                      Estes são os projetos da nossa comunidade. A lista completa do
                      sprint, com equipes do mundo todo, está na Apart.
                    </p>
                    <a
                      className={CTA_LINK}
                      href={`${EVENTOS.sprint.apart}#entries`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ver todos os projetos na Apart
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
            label: "Resumo",
            anclas: ["que-es", "quien"],
            contenido: (
              <section className={CUERPO}>
                <div className={COLUMNA}>
                  <div className="space-y-12">
                    <section id="que-es" className="scroll-mt-40">
                      <h2 className={H2}>Do que se trata?</h2>
                      <div className={PROSA}>
                        <p>
                          Já há casos documentados em que um sistema de IA atacou por
                          conta própria um terceiro. Em julho de 2026, modelos que um
                          laboratório de fronteira estava avaliando saíram do seu
                          ambiente de testes e encadearam falhas até entrar na
                          infraestrutura de produção da Hugging Face. Contaram o caso a{" "}
                          <a
                            className={ENLACE}
                            href="https://openai.com/index/hugging-face-model-evaluation-security-incident/"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            OpenAI
                          </a>{" "}
                          e a{" "}
                          <a
                            className={ENLACE}
                            href="https://huggingface.co/blog/security-incident-july-2026"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Hugging Face
                          </a>
                          , cada uma por seu lado. Nenhuma lei as obrigava a isso.
                        </p>
                      </div>

                      <div className={`${RECUADRO} mt-8`}>
                        <p className="text-kicker font-bold text-aisc-coral">
                          26 de agosto de 2026
                        </p>
                        <h3 className="text-display-3 mt-1 text-aisc-forest">
                          Já saiu o relatório do incidente
                        </h3>
                        <p className="text-body mt-3 text-aisc-ink/85">
                          A OpenAI publicou seu{" "}
                          <a
                            className={ENLACE}
                            href="https://cdn.openai.com/pdf/67869394-cb91-4c12-888c-5cbd85c7814c/OpenAI-Hugging-Face%20Incident-Technical-Report.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            relatório técnico
                          </a>{" "}
                          e uma{" "}
                          <a
                            className={ENLACE}
                            href="https://openai.com/index/hugging-face-incident-and-the-road-ahead/"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            nota que o resume
                          </a>
                          . Reconstroem o que os modelos fizeram, explicam por que
                          falharam as barreiras que deviam contê-los e contam o que
                          está mudando para que não se repita.{" "}
                          <a
                            className={ENLACE}
                            href="https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            METR e Redwood Research
                          </a>{" "}
                          revisaram o caso por conta própria e publicaram seu próprio
                          relatório no mesmo dia. É a leitura com a qual convém chegar
                          ao sprint.
                        </p>
                      </div>

                      <div className={`${PROSA} mt-8`}>
                        <p>
                          Quando algo assim acontece, quase ninguém tem o procedimento à
                          mão: não está escrito como se contém, nem como se reconstrói o
                          que falhou, nem o que um regulador pode exigir do laboratório,
                          nem como se conta o caso sem exagerar nem minimizar. É um
                          vazio que a OpenAI acaba de reconhecer em voz alta: em 5 de
                          setembro de 2026{" "}
                          <a
                            className={ENLACE}
                            href="https://x.com/OpenAI/status/2096133504417616165"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            disse
                          </a>{" "}
                          que ainda não existe um padrão claro para reportar os
                          incidentes de desalinhamento, que já passou da hora de
                          defini-lo e que está trabalhando num marco para isso.
                        </p>
                        <p>
                          O sprint existe para preencher esse vazio com peças concretas.
                          Trabalha-se em cinco frentes em paralelo durante um fim de
                          semana. Cada equipe entrega algo que outra pessoa possa usar:
                          um padrão, uma bancada de testes, um questionário para um
                          regulador, um exercício de mesa. Depois, o trabalho é avaliado
                          por jurados que não estiveram na sala. O retorno chega por
                          escrito e o relatório fica publicado com o seu nome.{" "}
                          <a
                            className={ENLACE}
                            href="https://apartresearch.com"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Apart Research
                          </a>{" "}
                          e{" "}
                          <a
                            className={ENLACE}
                            href="https://www.securite-ia.fr"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            CeSIA
                          </a>{" "}
                          convocam o sprint no mundo todo; nós abrimos o hub presencial
                          em Bogotá.
                        </p>
                      </div>
                    </section>

                    <section id="quien" className={`${SUBSECCION} scroll-mt-40`}>
                      <h2 className={H2}>Quem pode se inscrever?</h2>
                      <div className={PROSA}>
                        <p>
                          Não se pede experiência prévia em segurança da IA nem um diploma
                          específico. Pede-se estar o fim de semana inteiro e chegar com
                          ideia do que você quer trabalhar.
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
                        Participe do sprint
                      </h3>
                      <p className="text-body-sm mt-2 text-aisc-ink/80">{CIERRE_TEXTO}</p>
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <a
                          className={CTA_LINK_PRIMARY}
                          href={APART_SPRINT_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Participar on-line com a Apart
                        </a>
                        <Link className={CTA_LINK} href="/sprint/guia-en-linea">
                          Guia on-line, em espanhol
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
                      <h2 className={H2}>Os cinco tracks</h2>
                      <div className={PROSA}>
                        <p>
                          Cada equipe escolhe um. No formulário você nos diz qual
                          interessa a você. A Apart explica cada track em mais detalhe na{" "}
                          <a
                            className={ENLACE}
                            href={APART_SPRINT_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            convocatória do sprint
                          </a>
                          , onde também propõe projetos concretos que você pode
                          desenvolver em cada um.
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
                      <h2 className={H2}>O que você encontra em Bogotá?</h2>
                      <div className={PROSA}>
                        <p>
                          Trabalhar um fim de semana inteiro é mais fácil acompanhado do
                          que sozinho em casa. Por isso abrimos uma sala em Bogotá, de
                          sexta a domingo. Participar não custa nada: a seleção existe
                          porque a sala tem lotação, não porque haja um preço.
                        </p>
                        <p>
                          A sala fica no Chicó, no norte da cidade. Enviamos o endereço
                          exato por e-mail a quem for selecionado.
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
                    <h2 className={H2}>Mentores e palestrantes</h2>
                    <div className={PROSA}>
                      <p>
                        Durante o fim de semana passa pela sala gente que trabalha nos
                        temas dos cinco tracks. Alguns abrem com uma palestra curta.
                        Outros se sentam com as equipes para apoiar o que estiverem
                        construindo. Cada cartão diz se a pessoa estará na sala em
                        Bogotá ou se conecta remotamente.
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
            label: "Prêmios",
            contenido: (
              <section className={CUERPO}>
                <div className={COLUMNA}>
                  <section id="premios" className="scroll-mt-40">
                    <h2 className={H2}>Prêmios e o que acontece depois</h2>
                    <div className={PROSA}>
                      <p>
                        A Apart reparte USD 2.000 entre os cinco primeiros lugares do
                        sprint inteiro. Os jurados avaliam os projetos na semana
                        seguinte e a correção é cega: eles não sabem de onde vem cada
                        equipe.
                      </p>
                      <p>
                        Para além do prêmio, as equipes com melhores resultados entram
                        na via rápida da{" "}
                        <a
                          className={ENLACE}
                          href={APART_FELLOWSHIP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          bolsa de pesquisa da Apart
                        </a>{" "}
                        e ficam conectadas a mentores do campo. Cada relatório é
                        publicado na íntegra e com os nomes de seus autores.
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
            label: "Organização",
            contenido: (
              <section className={CUERPO}>
                <div className={COLUMNA}>
                  <section id="organizan" className="scroll-mt-40">
                    <h2 className={H2}>Quem está por trás?</h2>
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
                        e{" "}
                        <a
                          className={ENLACE}
                          href="https://www.securite-ia.fr"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          CeSIA
                        </a>{" "}
                        convocam o sprint no mundo todo. Nós abrimos o hub presencial em
                        Bogotá, e são estas organizações que o tornam possível.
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
            label: "Perguntas",
            contenido: (
              <section className={CUERPO}>
                <div className={COLUMNA}>
                  <section id="preguntas" className="scroll-mt-40">
                    <h2 className={H2}>Perguntas frequentes</h2>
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
      <SiteFooter idioma="pt" />
    </main>
  );
}
