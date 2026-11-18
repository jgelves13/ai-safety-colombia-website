import type { Idioma } from "./idiomas";

/* Todo el texto que ve quien llena el formulario del sprint, en los tres
   idiomas. Vive fuera del componente porque el formulario ya es largo y porque
   así se revisa la traducción entera de un vistazo. Los identificadores de las
   opciones (containment, solo, bogota…) no se traducen: son los que viajan a la
   base de datos. */

export type TextosAplicar = {
  /* Estado cerrado */
  cerradoTitulo: string;
  cerradoCuerpo: string;
  cerradoEnLinea: string;
  volverAlSprint: string;

  /* Estado enviado */
  enviadoTitulo: string;
  enviadoCuerpo1: string;
  enviadoCuerpo2: string;
  enviadoGrupo: string;

  /* Fallo al guardar */
  fallaAntes: string;
  fallaDespues: string;

  /* Validación */
  resumenTitulo: string;
  faltaResponder: string;
  correoMal: string;
  whatsappMal: string;
  limite: (tope: number) => string;
  opcional: string;
  trampa: string;

  /* Etiquetas del resumen de arriba, una por campo obligatorio */
  falta: Record<string, string>;

  /* Secciones */
  seccionBasicos: string;
  seccionTrayectoria: string;
  trayectoriaNota: string;
  seccionSeleccion: string;
  seleccionNota: string;
  ejemplosAntes: string;
  ejemplosEnlace: string;
  ejemplosDespues: string;
  seccionServir: string;
  seccionAntes: string;

  /* Campos */
  nombre: string;
  apellidos: string;
  correo: string;
  correoAyuda: string;
  whatsapp: string;
  whatsappAyuda: string;
  linkedin: string;
  linkedinAyuda: string;
  carrera: string;
  carreraAyuda: string;
  motivo: string;
  motivoAyuda: string;
  motivoCortoAyuda: string;
  problema: string;
  problemaAyuda: string;
  frente: string;
  frenteAyuda: string;
  equipo: string;
  equipoAyuda: string;
  companeros: string;
  companerosAyuda: string;
  acceso: string;
  accesoAyuda: string;
  extra: string;
  extraAyuda: string;

  /* Cierre */
  confirmacionIA: string;
  privacidadAntes: string;
  /* El corto no pregunta ni el frente ni en que anda, asi que el aviso
     tiene que decir otra cosa. */
  privacidadCortaAntes: string;
  privacidadDespues: string;
  enviar: string;
  enviando: string;
  guardado: string;

  /* Opciones */
  tracks: Record<string, string>;
  equipos: Record<string, string>;
  disponibilidad: string;
  disponibilidadAyuda: string;
  disponibilidades: Record<string, string>;
};

export const RUTA_SPRINT: Record<Idioma, string> = {
  es: "/aiincidentresponsesprint",
  en: "/en/aiincidentresponsesprint",
  pt: "/pt/aiincidentresponsesprint",
};

const es: TextosAplicar = {
  cerradoTitulo: "Las aplicaciones ya cerraron",
  cerradoCuerpo:
    "El plazo para el hub de Bogotá se cerró el 6 de septiembre. Aún puedes participar en línea con Apart, que recibe proyectos hasta el domingo del sprint, y unirte al grupo de WhatsApp para formar equipo y recibir mentoría de nuestro hub.",
  cerradoEnLinea: "Participar en línea",
  volverAlSprint: "Volver al sprint",

  enviadoTitulo: "Recibimos tu aplicación",
  enviadoCuerpo1:
    "Te llega una confirmación al correo que nos diste. Revisamos las aplicaciones a medida que llegan y respondemos a todo el mundo antes del sprint, sin importar el resultado.",
  enviadoCuerpo2:
    "Mientras tanto, el grupo de WhatsApp es por donde compartimos lo que conviene leer antes.",
  enviadoGrupo: "Entrar al grupo",

  fallaAntes:
    "No pudimos guardar tu aplicación. Vuelve a intentarlo en un minuto; lo que escribiste sigue acá. Si falla otra vez, escríbenos a ",
  fallaDespues: " y la recibimos por correo.",

  resumenTitulo: "Falta responder esto antes de enviar:",
  faltaResponder: "Falta responder.",
  correoMal: "Revisa el correo: parece que le falta algo.",
  whatsappMal: "Revisa el número: con el indicativo del país y sin letras.",
  limite: (tope) => `Pasaste el límite de ${tope} caracteres.`,
  opcional: " (opcional)",
  trampa: "No llenes este campo",

  falta: {
    firstName: "Tu nombre",
    lastName: "Tus apellidos",
    email: "Tu correo",
    whatsapp: "Tu WhatsApp",
    linkedin: "Tu LinkedIn",
    career: "En qué andas ahora",
    reason: "Por qué quieres participar",
    hubProblem: "El problema que te gustaría abordar",
    hubTrack: "El frente que te llama",
    hubTeam: "Si aplicas solo o con equipo",
    hubAvailability: "Si puedes estar el fin de semana",
    aiConfirm: "La confirmación sobre el uso de IA",
    hubTeamNames: "Con quién aplicas",
  },

  seccionBasicos: "Datos básicos",
  seccionTrayectoria: "Tu trayectoria",
  trayectoriaNota:
    "No pedimos credenciales ni experiencia previa en seguridad de la IA. Saber de dónde vienes nos sirve para la selección y para que el viernes te sea más fácil dar con un equipo.",
  seccionSeleccion: "Tu propuesta para el sprint",
  seleccionNota:
    "Responde con tu propio razonamiento: no aceptamos aplicaciones escritas por un modelo.",
  ejemplosAntes: "Si todavía no te imaginas un proyecto, mira los ",
  ejemplosEnlace: "proyectos de ejemplo que Apart propone en cada frente",
  ejemplosDespues:
    ". Puedes partir de uno de esos y torcerlo hacia lo que ya sabes hacer.",
  seccionServir: "Para que el fin de semana te sirva",
  seccionAntes: "Antes de enviar",

  nombre: "Nombre",
  apellidos: "Apellidos",
  correo: "Correo",
  correoAyuda: "Acá te avisamos si quedaste y por acá mandamos la sede.",
  whatsapp: "WhatsApp",
  whatsappAyuda:
    "Con el indicativo del país. Es por donde coordinamos el fin de semana; no lo usamos para nada más.",
  linkedin: "LinkedIn",
  linkedinAyuda: "Si no tienes, pega otro perfil donde se vea en qué has trabajado.",
  carrera: "¿En qué andas ahora?",
  carreraAyuda: "Qué estudias o en qué trabajas, y desde hace cuánto.",
  motivo: "¿Por qué quieres participar en este sprint?",
  motivoAyuda: "Qué te trajo hasta acá y qué esperas llevarte del fin de semana.",
  motivoCortoAyuda:
    "Con tres o cuatro frases nos basta. Qué te trajo hasta acá y qué esperas llevarte del fin de semana.",
  problema: "¿Qué problema te gustaría abordar en el sprint?",
  problemaAyuda:
    "Hasta unas 200 palabras. No buscamos una propuesta cerrada; sí ver si te imaginas algo concreto y abordable en un fin de semana.",
  frente: "¿Cuál de los cinco frentes te llama más?",
  frenteAyuda: "No es un compromiso. Los equipos se arman el viernes y puedes terminar en otro.",
  equipo: "¿Aplicas solo o con equipo?",
  equipoAyuda:
    "Los equipos son de una a cinco personas. Si aplicas solo, el viernes en la noche armamos equipos en la sala con quien esté en la misma situación.",
  companeros: "¿Con quiénes aplicas?",
  companerosAyuda:
    "Los nombres de las personas con las que vienes. Cada una tiene que llenar este formulario por su lado.",
  acceso: "¿Necesitas algo para poder participar?",
  accesoAyuda:
    "Restricciones de alimentación, accesibilidad, horarios, cuidado de alguien. Lo que nos digas acá lo tenemos en cuenta al organizar.",
  extra: "¿Algo más que quieras contarnos?",
  extraAyuda: "Opcional de verdad. Si no se te ocurre nada, déjalo en blanco.",

  confirmacionIA:
    "Las respuestas de esta aplicación las escribí yo. Pude usar un modelo para corregir la redacción, pero el razonamiento es mío.",
  privacidadCortaAntes:
    "Usamos la información que compartes para seleccionar a los participantes y organizar el fin de semana. Si eres seleccionado, los demás participantes podrán ver tu nombre, tu afiliación y tu LinkedIn. Para inscribirte en el evento global compartimos tu nombre, tu correo y tu perfil con Apart Research. Tu correo, tu WhatsApp y lo que escribiste acá son confidenciales. Si en algún momento quieres que eliminemos tus datos, puedes escribirnos a ",
  privacidadAntes:
    "Usamos la información que compartes para seleccionar a los participantes y organizar el fin de semana. Si eres seleccionado, los demás participantes podrán ver tu nombre, tu afiliación, tu LinkedIn, en qué estás trabajando y el frente que elegiste, para facilitar la formación de equipos. Para inscribirte en el evento global compartimos tu nombre, tu correo y tu perfil con Apart Research. Tu correo, tu WhatsApp y tus respuestas a las dos últimas preguntas serán confidenciales. Si en algún momento quieres que eliminemos tus datos, puedes escribirnos a ",
  privacidadDespues: ".",
  enviar: "Enviar aplicación",
  enviando: "Enviando…",
  guardado: "Lo que escribes se guarda en este navegador mientras no lo envíes.",

  tracks: {
    containment: "Estándares de contención",
    analysis: "Análisis del incidente",
    regulatory: "Respuesta regulatoria",
    communication: "Estrategia de comunicación",
    open: "Track abierto",
    either: "Todavía no lo tengo claro",
  },
  equipos: {
    solo: "Aplico solo y quiero que me ayuden a armar equipo",
    equipo: "Aplico con un equipo ya armado",
  },
  disponibilidad: "¿Qué tan seguro estás de que puedes estar todo el fin de semana?",
  disponibilidadAyuda:
    "El sprint va del viernes en la tarde al domingo en la noche. Los equipos se arman contando contigo, así que preferimos saberlo desde ahora.",
  disponibilidades: {
    seguro: "Seguro: ya lo tengo bloqueado",
    casi: "Casi seguro: me falta confirmar algo",
    parcial: "Solo puedo una parte del fin de semana",
    no_se: "Todavía no lo sé",
  },
};

const en: TextosAplicar = {
  cerradoTitulo: "Applications have closed",
  cerradoCuerpo:
    "The deadline for the Bogotá hub closed on 6 September. You can still take part online with Apart, which accepts projects until the Sunday of the sprint, and join the WhatsApp group to form a team and get mentorship from our hub.",
  cerradoEnLinea: "Take part online",
  volverAlSprint: "Back to the sprint",

  enviadoTitulo: "We have your application",
  enviadoCuerpo1:
    "A confirmation is on its way to the address you gave us. We review applications as they arrive and we answer everyone before the sprint, whatever the outcome.",
  enviadoCuerpo2:
    "In the meantime, the WhatsApp group is where we share what is worth reading beforehand.",
  enviadoGrupo: "Join the group",

  fallaAntes:
    "We could not save your application. Try again in a minute; what you wrote is still here. If it fails again, write to us at ",
  fallaDespues: " and we will take it by email.",

  resumenTitulo: "These are still missing:",
  faltaResponder: "This one is missing.",
  correoMal: "Check the address: something seems to be missing.",
  whatsappMal: "Check the number: country code included, no letters.",
  limite: (tope) => `You went over the ${tope} character limit.`,
  opcional: " (optional)",
  trampa: "Do not fill in this field",

  falta: {
    firstName: "Your first name",
    lastName: "Your last name",
    email: "Your email",
    whatsapp: "Your WhatsApp number",
    linkedin: "Your LinkedIn",
    career: "What you are doing right now",
    reason: "Why you want to take part",
    hubProblem: "The problem you would like to work on",
    hubTrack: "The track that appeals to you",
    hubTeam: "Whether you apply alone or with a team",
    hubAvailability: "Whether you can be there for the weekend",
    aiConfirm: "The confirmation about the use of AI",
    hubTeamNames: "Who you are applying with",
  },

  seccionBasicos: "Basics",
  seccionTrayectoria: "Your background",
  trayectoriaNota:
    "We ask for no credentials and no prior experience in AI safety. Knowing where you come from helps us with selection, and it makes it easier for you to find a team on Friday.",
  seccionSeleccion: "Your proposal for the sprint",
  seleccionNota:
    "Answer in your own reasoning: we do not accept applications written by a model.",
  ejemplosAntes: "If you cannot picture a project yet, look at the ",
  ejemplosEnlace: "example projects Apart proposes for each track",
  ejemplosDespues:
    ". You can start from one of those and bend it toward what you already know how to do.",
  seccionServir: "So the weekend works for you",
  seccionAntes: "Before you send it",

  nombre: "First name",
  apellidos: "Last name",
  correo: "Email",
  correoAyuda: "This is where we tell you if you got in, and where we send the venue.",
  whatsapp: "WhatsApp",
  whatsappAyuda:
    "With the country code. It is how we coordinate over the weekend, and we use it for nothing else.",
  linkedin: "LinkedIn",
  linkedinAyuda: "If you do not have one, paste another profile that shows what you have worked on.",
  carrera: "What are you doing right now?",
  carreraAyuda: "What you study or where you work, and for how long.",
  motivo: "Why do you want to take part in this sprint?",
  motivoAyuda: "What brought you here and what you hope to leave the weekend with.",
  motivoCortoAyuda:
    "Three or four sentences are enough. What brought you here and what you hope to leave the weekend with.",
  problema: "What problem would you like to work on during the sprint?",
  problemaAyuda:
    "Up to about 200 words. We are not looking for a finished proposal; we want to see whether you can picture something concrete and doable in a weekend.",
  frente: "Which of the five tracks appeals to you most?",
  frenteAyuda: "It is not a commitment. Teams form on Friday and you may well end up on another one.",
  equipo: "Are you applying alone or with a team?",
  equipoAyuda:
    "Teams are one to five people. If you apply alone, on Friday evening we put teams together in the room with everyone else in the same situation.",
  companeros: "Who are you applying with?",
  companerosAyuda:
    "The names of the people coming with you. Each of them has to fill in this form separately.",
  acceso: "Do you need anything in order to take part?",
  accesoAyuda:
    "Dietary restrictions, accessibility, timing, caring for someone. Whatever you tell us here we take into account when organising.",
  extra: "Anything else you want to tell us?",
  extraAyuda: "Genuinely optional. If nothing comes to mind, leave it blank.",

  confirmacionIA:
    "I wrote the answers in this application myself. I may have used a model to fix the wording, but the reasoning is mine.",
  privacidadCortaAntes:
    "We use the information you share to select the participants and to organise the weekend. If you are selected, the other participants will see your name, affiliation and LinkedIn. To register you for the global event we share your name, email and profile with Apart Research. Your email, your WhatsApp number and what you wrote here stay confidential. If at any point you want us to delete your data, you can write to us at ",
  privacidadAntes:
    "We use the information you share to select the participants and to organise the weekend. If you are selected, the other participants will see your name, affiliation, LinkedIn, what you are working on and the track you chose, so that teams come together more easily. To register you for the global event we share your name, email and profile with Apart Research. Your email, your WhatsApp number and your answers to the last two questions stay confidential. If at any point you want us to delete your data, you can write to us at ",
  privacidadDespues: ".",
  enviar: "Send application",
  enviando: "Sending…",
  guardado: "What you write is kept in this browser until you send it.",

  tracks: {
    containment: "Containment standards",
    analysis: "Incident analysis",
    regulatory: "Regulatory response",
    communication: "Communication strategy",
    open: "Open track",
    either: "I am not sure yet",
  },
  equipos: {
    solo: "I am applying alone and would like help finding a team",
    equipo: "I am applying with a team already formed",
  },
  disponibilidad: "How sure are you that you can be there for the whole weekend?",
  disponibilidadAyuda:
    "The sprint runs from Friday afternoon to Sunday night. Teams are put together counting on you, so we would rather know now.",
  disponibilidades: {
    seguro: "Sure: I already have it blocked off",
    casi: "Almost sure: something is still to be confirmed",
    parcial: "I can only make part of the weekend",
    no_se: "I do not know yet",
  },
};

const pt: TextosAplicar = {
  cerradoTitulo: "As inscrições já encerraram",
  cerradoCuerpo:
    "O prazo para o hub de Bogotá encerrou em 6 de setembro. Você ainda pode participar on-line com a Apart, que recebe projetos até o domingo do sprint, e entrar no grupo de WhatsApp para formar equipe e receber mentoria do nosso hub.",
  cerradoEnLinea: "Participar on-line",
  volverAlSprint: "Voltar ao sprint",

  enviadoTitulo: "Recebemos sua inscrição",
  enviadoCuerpo1:
    "Uma confirmação chega ao e-mail que você nos deu. Revisamos as inscrições conforme elas chegam e respondemos a todo mundo antes do sprint, qualquer que seja o resultado.",
  enviadoCuerpo2:
    "Enquanto isso, o grupo de WhatsApp é por onde compartilhamos o que vale a pena ler antes.",
  enviadoGrupo: "Entrar no grupo",

  fallaAntes:
    "Não conseguimos salvar sua inscrição. Tente de novo em um minuto; o que você escreveu continua aqui. Se falhar outra vez, escreva para ",
  fallaDespues: " e a recebemos por e-mail.",

  resumenTitulo: "Falta responder isto antes de enviar:",
  faltaResponder: "Falta responder.",
  correoMal: "Confira o e-mail: parece que falta algo.",
  whatsappMal: "Confira o número: com o código do país e sem letras.",
  limite: (tope) => `Você passou do limite de ${tope} caracteres.`,
  opcional: " (opcional)",
  trampa: "Não preencha este campo",

  falta: {
    firstName: "Seu nome",
    lastName: "Seu sobrenome",
    email: "Seu e-mail",
    whatsapp: "Seu WhatsApp",
    linkedin: "Seu LinkedIn",
    career: "No que você está agora",
    reason: "Por que você quer participar",
    hubProblem: "O problema que você gostaria de abordar",
    hubTrack: "A frente que te chama",
    hubTeam: "Se você se inscreve sozinho ou com equipe",
    hubAvailability: "Se você pode estar o fim de semana",
    aiConfirm: "A confirmação sobre o uso de IA",
    hubTeamNames: "Com quem você se inscreve",
  },

  seccionBasicos: "Dados básicos",
  seccionTrayectoria: "Sua trajetória",
  trayectoriaNota:
    "Não pedimos credenciais nem experiência prévia em segurança da IA. Saber de onde você vem nos serve para a seleção e para que na sexta seja mais fácil você encontrar uma equipe.",
  seccionSeleccion: "Sua proposta para o sprint",
  seleccionNota:
    "Responda com o seu próprio raciocínio: não aceitamos inscrições escritas por um modelo.",
  ejemplosAntes: "Se você ainda não consegue imaginar um projeto, veja os ",
  ejemplosEnlace: "projetos de exemplo que a Apart propõe em cada track",
  ejemplosDespues:
    ". Você pode partir de um deles e torcê-lo para o que já sabe fazer.",
  seccionServir: "Para que o fim de semana sirva a você",
  seccionAntes: "Antes de enviar",

  nombre: "Nome",
  apellidos: "Sobrenome",
  correo: "E-mail",
  correoAyuda: "É por aqui que avisamos se você entrou e por onde mandamos o local.",
  whatsapp: "WhatsApp",
  whatsappAyuda:
    "Com o código do país. É por onde coordenamos o fim de semana; não usamos para mais nada.",
  linkedin: "LinkedIn",
  linkedinAyuda: "Se você não tiver, cole outro perfil onde dê para ver no que você trabalhou.",
  carrera: "No que você está agora?",
  carreraAyuda: "O que você estuda ou onde trabalha, e há quanto tempo.",
  motivo: "Por que você quer participar deste sprint?",
  motivoAyuda: "O que trouxe você até aqui e o que espera levar do fim de semana.",
  motivoCortoAyuda:
    "Três ou quatro frases bastam. O que trouxe você até aqui e o que espera levar do fim de semana.",
  problema: "Que problema você gostaria de abordar no sprint?",
  problemaAyuda:
    "Até umas 200 palavras. Não buscamos uma proposta fechada; queremos ver se você imagina algo concreto e viável em um fim de semana.",
  frente: "Qual das cinco frentes mais te chama?",
  frenteAyuda: "Não é um compromisso. As equipes se formam na sexta e você pode acabar em outra.",
  equipo: "Você se inscreve sozinho ou com equipe?",
  equipoAyuda:
    "As equipes são de uma a cinco pessoas. Se você se inscrever sozinho, na sexta à noite montamos equipes na sala com quem estiver na mesma situação.",
  companeros: "Com quem você se inscreve?",
  companerosAyuda:
    "Os nomes das pessoas que vêm com você. Cada uma precisa preencher este formulário por conta própria.",
  acceso: "Você precisa de algo para poder participar?",
  accesoAyuda:
    "Restrições alimentares, acessibilidade, horários, cuidado de alguém. O que você contar aqui levamos em conta ao organizar.",
  extra: "Mais alguma coisa que você queira contar?",
  extraAyuda: "Opcional de verdade. Se não lhe ocorrer nada, deixe em branco.",

  confirmacionIA:
    "As respostas desta inscrição fui eu que escrevi. Posso ter usado um modelo para corrigir a redação, mas o raciocínio é meu.",
  privacidadCortaAntes:
    "Usamos as informações que você compartilha para selecionar os participantes e organizar o fim de semana. Se você for selecionado, os demais participantes poderão ver seu nome, sua afiliação e seu LinkedIn. Para inscrever você no evento global, compartilhamos seu nome, seu e-mail e seu perfil com a Apart Research. Seu e-mail, seu WhatsApp e o que você escreveu aqui são confidenciais. Se em algum momento você quiser que apaguemos seus dados, pode escrever para ",
  privacidadAntes:
    "Usamos as informações que você compartilha para selecionar os participantes e organizar o fim de semana. Se você for selecionado, os demais participantes poderão ver seu nome, sua afiliação, seu LinkedIn, no que você está trabalhando e a frente que escolheu, para facilitar a formação de equipes. Para inscrever você no evento global, compartilhamos seu nome, seu e-mail e seu perfil com a Apart Research. Seu e-mail, seu WhatsApp e suas respostas às duas últimas perguntas serão confidenciais. Se em algum momento você quiser que apaguemos seus dados, pode escrever para ",
  privacidadDespues: ".",
  enviar: "Enviar inscrição",
  enviando: "Enviando…",
  guardado: "O que você escreve fica guardado neste navegador enquanto não for enviado.",

  tracks: {
    containment: "Padrões de contenção",
    analysis: "Análise do incidente",
    regulatory: "Resposta regulatória",
    communication: "Estratégia de comunicação",
    open: "Track aberto",
    either: "Ainda não tenho claro",
  },
  equipos: {
    solo: "Inscrevo-me sozinho e quero ajuda para montar equipe",
    equipo: "Inscrevo-me com uma equipe já montada",
  },
  disponibilidad: "Quão certo você está de que pode estar o fim de semana inteiro?",
  disponibilidadAyuda:
    "O sprint vai da sexta à tarde até domingo à noite. As equipes são formadas contando com você, então preferimos saber desde já.",
  disponibilidades: {
    seguro: "Certo: já está reservado na minha agenda",
    casi: "Quase certo: falta confirmar uma coisa",
    parcial: "Só consigo parte do fim de semana",
    no_se: "Ainda não sei",
  },
};

export const TEXTOS_APLICAR: Record<Idioma, TextosAplicar> = { es, en, pt };
