import type { TopicId } from "@/content/topics";

export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const siteLinks = {
  github: "https://github.com/jorgegraells",
  linkedin: "https://www.linkedin.com/in/jorge-graells-4a2911117/",
  youtube: "https://www.youtube.com/@DevGraells",
  x: "https://x.com/DevGraells",
  tiktok: "https://www.tiktok.com/@devgraells",
  instagram: "https://www.instagram.com/devgraells/",
  email: "dev.graells@gmail.com",
} as const;

// Perfiles públicos: enlaces del pie, contacto y Sobre mí, y `sameAs` del JSON-LD
export const socialProfiles = [
  { label: "LinkedIn", href: siteLinks.linkedin },
  { label: "GitHub", href: siteLinks.github },
  { label: "YouTube", href: siteLinks.youtube },
  { label: "X", href: siteLinks.x },
  { label: "TikTok", href: siteLinks.tiktok },
  { label: "Instagram", href: siteLinks.instagram },
] as const;

export const sameAsProfiles = socialProfiles.map((p) => p.href);

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  role: string;
  highlight: string;
  tech: string[];
  status: string;
  links?: { label: string; href: string }[];
};

/** Página de texto legal o de transparencia (política editorial, privacidad) */
export type PolicyDoc = {
  href: string;
  tag: string;
  title: string;
  intro: string;
  /** Meta description (≤ 155). Si falta, se usa `intro`. */
  seoDescription?: string;
  sections: { title: string; text: string }[];
  contact: string;
};

/** Recortes del diccionario para componentes de cliente: lo que se les pasa viaja
 *  serializado dentro de cada página, así que solo reciben lo que usan. */
export type NavDict = {
  nav: Dictionary["nav"];
  theme: Dictionary["theme"];
  aboutHref: string;
  newsletterHref: string;
};
export type WorldDict = Pick<Dictionary, "world" | "projects" | "journey" | "contact">;

export type Dictionary = {
  nav: {
    about: string;
    projects: string;
    skills: string;
    journey: string;
    training: string;
    blog: string;
    news: string;
    newsletter: string;
    contact: string;
  };
  training: {
    tag: string;
    title: string;
    intro: string;
    authority: string;
    citedBy: { label: string; note: string; sources: { name: string; url: string }[] };
    photosTitle: string;
    photosCaption: string;
    photoAlts: [string, string];
    testimonials: { quote: string; name: string; role: string }[];
    articlesTitle: string;
    courses: { name: string; tagline: string; bullets: string[] }[];
    combinedNote: string;
    formatsTitle: string;
    formats: { name: string; detail: string; price: string }[];
    priceNote: string;
    cta: string;
    teaser: string;
    teaserCta: string;
  };
  blog: {
    title: string;
    subtitle: string;
    tag: string;
    readMore: string;
    back: string;
    minRead: string;
    updated: string;
    by: string;
    newsBadge: string;
    empty: string;
    /** Bloque de artículos relacionados al final de cada artículo */
    related: string;
    /** Botón de compartir (menú nativo del móvil o copiar enlace) */
    share: string;
    copied: string;
  };
  aboutPage: {
    href: string;
    tag: string;
    title: string;
    headline: string;
    journeyTitle: string;
    trainingTitle: string;
    trainingItems: string[];
    trainingCta: string;
    writingTitle: string;
    writingText: string;
    editorialLink: string;
    elsewhereTitle: string;
  };
  editorial: PolicyDoc;
  privacy: PolicyDoc & { updated: string };
  feed: { href: string; title: string; description: string };
  /** Página del boletín (/es/boletin, /en/newsletter): qué llega, temas y alta */
  newsletterPage: {
    href: string;
    tag: string;
    title: string;
    intro: string;
    seoTitle: string;
    seoDescription: string;
    weeklyTitle: string;
    weeklyText: string;
    alertsTitle: string;
    alertsText: string;
    topicsTitle: string;
    topicsText: string;
    privacyText: string;
    comingSoon: string;
    /** Cabecera y pie del folio en modo expediente */
    section: string;
    footer: string;
  };
  subscribe: {
    title: string;
    text: string;
    placeholder: string;
    button: string;
    sending: string;
    ok: string;
    invalid: string;
    error: string;
    note: string;
    /** Pregunta encima de las casillas de temas */
    topicsLegend: string;
    /** Error si se desmarcan todas */
    noTopic: string;
    /** Nombre de cada tema en las casillas (el mismo que `topics.items[id].name`;
     *  va aquí para que el formulario, que es de cliente, no cargue todo `topics`) */
    topicNames: Record<TopicId, string>;
    /** Entradilla cuando además se pueden pedir avisos urgentes (lista de avisos montada) */
    textChoice: string;
    /** Pregunta y casillas de qué correos recibir: resumen semanal y avisos urgentes */
    deliveryLegend: string;
    weekly: string;
    alerts: string;
    alertsHint: string;
    /** Error si se desmarcan las dos */
    noDelivery: string;
    confirmed: { href: string; title: string; text: string; cta: string };
  };
  news: {
    tag: string;
    title: string;
    subtitle: string;
    empty: string;
  };
  /** Paginación de los listados (blog, noticias y temas) */
  pager: { label: string; newer: string; older: string; page: string; of: string };
  /** Temas del blog y del boletín. Ids y direcciones base: src/content/topics.ts */
  topics: {
    /** Etiqueta sobre el título de la página de tema */
    tag: string;
    /** Etiqueta de la fila de temas en artículos y portadas */
    label: string;
    otherTopics: string;
    rss: string;
    entries: string;
    empty: string;
    allArticles: string;
    items: Record<
      TopicId,
      {
        /** Nombre corto: chips y casillas del boletín */
        name: string;
        /** Último tramo de la dirección: /es/blog/tema/<slug> */
        slug: string;
        title: string;
        intro: string;
        seoTitle: string;
        seoDescription: string;
      }
    >;
  };
  hero: {
    greeting: string;
    name: string;
    role: string;
    tagline: string;
    playable: string;
    statYears: string;
    statProjects: string;
    holoAlt: string;
    ctaProjects: string;
    ctaContact: string;
    ctaWorld: string;
    scroll: string;
  };
  world: {
    title: string;
    loading: string;
    hint: string;
    hintTouch: string;
    hintNear: string;
    hintNearTouch: string;
    enterAction: string;
    close: string;
    exit: string;
    escHint: string;
    building: string;
    greet: string;
    next: string;
    hintUse: string;
    hintUseTouch: string;
    hintRead: string;
    hintReadTouch: string;
    hintOpen: string;
    hintOpenTouch: string;
    clickToLook: string;
    jump: string;
    closeLabel: string;
    goalToast: string;
    actions: { talk: string; use: string; read: string; open: string };
    elder: { name: string; title: string; intro: string; outro: string };
    mailbox: { name: string; title: string };
    board: { name: string; title: string; news: string; articles: string; more: string; training: string; allNews: string; allArticles: string };
    quest: { pill: string; title: string; objective: string; done: string; reward: string };
    ball: { hint: string };
    plain: { open: string; title: string; intro: string; projects: string; noWebgl: string; back: string };
    intro: {
      eyebrow: string;
      title: string;
      body: string;
      cta: string;
      controls: string[];
      controlsTouch: string[];
    };
    status: {
      open: string;
      title: string;
      playerClass: string;
      level: string;
      epithet: string;
      equipmentLabel: string;
      attributes: { name: string; value: number }[];
      equipment: { slot: string; items: string }[];
    };
    personal: {
      library: string;
      geek: string;
      libraryTitle: string;
      libraryLines: string[];
    };
    theme: {
      toOverworld: string;
      toVoxel: string;
    };
  };
  about: { title: string; paragraphs: string[] };
  projects: { title: string; subtitle: string; highlightLabel: string; items: Project[] };
  skills: {
    title: string;
    groups: { name: string; items: string[] }[];
  };
  journey: {
    title: string;
    items: { period: string; title: string; description: string }[];
  };
  contact: { title: string; text: string; cta: string };
  footer: { rights: string; rss: string };
  /** Botón de cambio de modo: oscuro (arcade) y claro (expediente) */
  theme: { toLight: string; toDark: string; toLightLabel: string; toDarkLabel: string };
  /** Textos del modo claro "Expediente" */
  dossier: {
    file: string;
    classification: string;
    folio: string;
    of: string;
    switchLocale: string;
    subject: {
      section: string;
      stamp: string;
      stampSub: string;
      greeting: string;
      photoCaption: string;
      photoAlt: string;
      fields: { name: string; occupation: string; specialty: string; phone: string; address: string; contact: string };
      specialtyValue: string;
      withheld: string;
      withheldLabel: string;
      phoneTip: string;
      addressTip: string;
      summary: string;
      footer: string;
    };
    report: {
      section: string;
      title: string;
      beforeCompany: string;
      afterCompany: string;
      second: string;
      companyLabel: string;
      companyTip: string;
      capabilities: string;
      capabilityItems: { label: string; text: string }[];
      footer: string;
    };
    proof: {
      section: string;
      title: string;
      intro: string;
      levelLegend: string;
      levels: [string, string, string];
      modeLegend: string;
      modeRedact: string;
      modeFilter: string;
      questionLabel: string;
      question: string;
      answerLabel: string;
      fragmentsLabel: string;
      inContext: string;
      outContext: string;
      reserved: string;
      fragments: [{ name: string; text: string }, { name: string; text: string }, { name: string; text: string }];
      answer: {
        a1: string; date: string; a2: string; who: string; a3: string; tolerance: string; a4: string; manual: string; a5: string;
        catDate: string; catWho: string; catTolerance: string; redactedLabel: string;
        leak: string; leakNote: string;
        noAccess: string; publicOnly: string; noLeak: string;
      };
      footer: string;
    };
    annexes: { section: string; title: string; mediaLabel: string; readMore: string; note: string; footer: string };
    background: { section: string; title: string; margin: string; training: string; sessionLabel: string; trainingCta: string; footer: string };
    record: { section: string; title: string; received: string; news: string; guide: string; all: string };
    close: { title: string; text: string; social: string; footer: string };
    /** Pestañas en las páginas interiores */
    pages: { home: string; blog: string; news: string; training: string; newsletter: string; contact: string };
    ledger: { blogSection: string; newsSection: string; entries: string; footer: string };
    newspaper: { name: string; issue: string; more: string };
    article: {
      section: string;
      news: string;
      guide: string;
      fields: { type: string; author: string; date: string; updated: string; reading: string; subjects: string };
      summary: string;
      received: string;
      sources: string;
      related: string;
      back: string;
      backNews: string;
      end: string;
    };
    trainingPage: {
      section: string;
      credentials: string;
      program: string;
      photos: string;
      photoLabel: string;
      statements: string;
      footer: string;
    };
    aboutPage: { section: string; report: string; channels: string };
    editorialPage: { section: string; clause: string; footer: string };
    privacyPage: { section: string; clause: string; footer: string };
  };
};

const es: Dictionary = {
  nav: {
    about: "Sobre mí",
    projects: "Proyectos",
    skills: "Stack",
    journey: "Trayectoria",
    training: "Formación",
    blog: "Artículos",
    news: "News",
    newsletter: "Boletín",
    contact: "Contacto",
  },
  training: {
    tag: "SKILL TREE",
    title: "Formación para empresas",
    intro:
      "Ciberseguridad e inteligencia artificial contadas para que las entienda toda la plantilla, no solo el equipo técnico. Hoy son conocimiento tan básico como saber usar el correo, y la mayoría de incidentes empiezan en una persona, no en un servidor.",
    authority:
      "Llevo más de 5 años como responsable de seguridad informática en una empresa industrial, deteniendo ataques reales, y construyo asistentes de IA que trabajan con el conocimiento completo de una empresa. Lo que cuento en estas sesiones es lo que aplico cada día, y ya he formado en IA y ciberseguridad a plantillas como la de Rodmu.",
    citedBy: {
      label: "Citado por",
      note: "como fuente sobre seguridad industrial",
      sources: [
        { name: "Viakoo", url: "https://www.viakoo.com/blog/daily-ot-security-news-november-08-2026/" },
        { name: "Security Boulevard", url: "https://securityboulevard.com/2026/11/daily-ot-security-news-november-08-2026/" },
      ],
    },
    articlesTitle: "Lo que cuento en el blog",
    photosTitle: "Así es una sesión",
    photosCaption:
      "Formación de ciberseguridad a la plantilla completa de una empresa industrial: amenazas comunes, phishing e ingeniería social.",
    photoAlts: [
      "Jorge Graells impartiendo una formación de ciberseguridad a una plantilla, señalando una diapositiva sobre amenazas comunes: phishing, ransomware e ingeniería social",
      "Sala de formación llena durante una sesión de ciberseguridad para empresas impartida por Jorge Graells",
    ],
    testimonials: [
      {
        quote:
          "Se nota que has dedicado mucho tiempo a preparar esta formación tan necesaria en las empresas. ¡Felicidades por la buena labor realizada!",
        name: "F. C.",
        role: "Business Development Manager",
      },
      {
        quote: "Una charla muy interesante. ¡Gracias, Jorge!",
        name: "M. P.",
        role: "Director de Operaciones",
      },
    ],
    courses: [
      {
        name: "Ciberseguridad",
        tagline: "Que nadie de tu equipo sea la puerta de entrada",
        bullets: [
          "Phishing y fraudes: reconocerlos antes de hacer clic",
          "Contraseñas, accesos y doble factor sin dolor",
          "Buenas prácticas en el día a día: correo, wifi, móvil, teletrabajo",
          "Qué hacer y qué no hacer cuando algo huele raro",
          "Casos reales de ataques detectados y frenados",
        ],
      },
      {
        name: "Inteligencia Artificial",
        tagline: "Sacarle partido sin meter la pata",
        bullets: [
          "Qué puede y qué no puede hacer la IA hoy",
          "Usarla sin filtrar datos de la empresa",
          "Prompts útiles para tareas reales de cada puesto",
          "Riesgos: alucinaciones, privacidad y dependencia",
          "Oportunidades concretas por departamento",
        ],
      },
    ],
    combinedNote:
      "¿Las dos? Hay una modalidad combinada que junta lo esencial de ambas en una sola sesión de 3 horas.",
    formatsTitle: "Formatos y tarifas orientativas",
    formats: [
      {
        name: "Sesión de 2 horas",
        detail: "una formación, ciberseguridad o IA",
        price: "desde 300 €",
      },
      {
        name: "Sesión combinada de 3 horas",
        detail: "ciberseguridad + IA en un solo bloque",
        price: "desde 500 €",
      },
      {
        name: "Pack de 3 sesiones",
        detail: "para plantillas grandes o por departamentos",
        price: "desde 1.200 €",
      },
      {
        name: "Sesión privada individual",
        detail: "protección personal frente a riesgos de la IA",
        price: "desde 200 €",
      },
    ],
    priceNote:
      "El precio final depende del tamaño de la plantilla, el formato y el número de sesiones. Lo cerramos en una llamada de 10-15 minutos, sin compromiso.",
    cta: "Reservar una llamada",
    teaser:
      "Formación en ciberseguridad e IA para toda la plantilla, no solo para el equipo técnico. Buenas prácticas, riesgos reales y cómo sacarle partido a la IA sin meter la pata.",
    teaserCta: "Ver formaciones",
  },
  blog: {
    title: "Artículos",
    subtitle: "Notas sobre IA, desarrollo y posicionamiento",
    tag: "DEV LOG",
    readMore: "Leer artículo",
    back: "Volver a artículos",
    minRead: "min de lectura",
    updated: "Actualizado",
    by: "Por",
    newsBadge: "News",
    empty: "Todavía no hay artículos publicados.",
    related: "Sigue la historia",
    share: "Compartir",
    copied: "Enlace copiado",
  },
  aboutPage: {
    href: "/es/sobre-mi",
    tag: "PERFIL",
    title: "Sobre mí",
    headline: "Ingeniero de software especializado en industria, IA y ciberseguridad, y formador para empresas.",
    journeyTitle: "Trayectoria",
    trainingTitle: "Formaciones impartidas",
    trainingItems: [
      "Ciberseguridad para la plantilla completa de una empresa industrial.",
      "Inteligencia artificial y ciberseguridad para la plantilla de Rodmu.",
    ],
    trainingCta: "Ver las formaciones",
    writingTitle: "Lo que escribo",
    writingText: "En el blog escribo guías y noticias sobre ciberseguridad e inteligencia artificial, pensadas para empresas y para cualquier persona que use la tecnología a diario. Cada dato lleva su fuente.",
    editorialLink: "Cómo trabajo: política editorial",
    elsewhereTitle: "Dónde encontrarme",
  },
  editorial: {
    href: "/es/politica-editorial",
    tag: "TRANSPARENCIA",
    title: "Política editorial",
    intro: "Los artículos y noticias de esta web los firma Jorge Graells. Aquí explico cómo se preparan, de dónde salen los datos y qué hacer si ves un error.",
    sections: [
      {
        title: "Quién escribe",
        text: "Todo lo que se publica aquí sale bajo mi nombre y mi responsabilidad. Escribo sobre lo que conozco de primera mano: ciberseguridad, inteligencia artificial aplicada y desarrollo de software.",
      },
      {
        title: "De dónde salen los datos",
        text: "Cada dato, cifra o cita sale de una fuente que se puede consultar, y la enlazo en el propio texto. Siempre que existe uso la fuente original: el comunicado de la empresa afectada, el aviso de la autoridad (INCIBE, CISA, FBI...) o el documento oficial. Si algo no se puede verificar, no se publica.",
      },
      {
        title: "Cómo se tratan las noticias",
        text: "En las noticias separo lo confirmado de lo que todavía no se sabe, y no atribuyo un ataque a ninguna persona, grupo o país si no lo ha hecho antes una fuente oficial. Cuando hay novedades, actualizo la noticia y la fecha de actualización aparece al principio.",
      },
      {
        title: "Herramientas",
        text: "Uso herramientas digitales, incluida la inteligencia artificial, para vigilar fuentes, detectar sucesos y preparar borradores. Ninguna sustituye la comprobación: los datos se contrastan con la fuente original antes de publicarse.",
      },
      {
        title: "Independencia",
        text: "No publico contenido patrocinado ni cobro por aparecer en un artículo. Cuando un texto menciona mis formaciones es porque el tema está relacionado, y queda claro que son mías.",
      },
    ],
    contact: "Si encuentras un error o una información que haya cambiado, escríbeme. Lo reviso y, si procede, lo corrijo cuanto antes y queda reflejada la fecha de actualización:",
  },
  privacy: {
    href: "/es/privacidad",
    tag: "PRIVACIDAD",
    title: "Política de privacidad",
    updated: "Última actualización: 25 de noviembre de 2026",
    intro: "Esta web es de Jorge Graells. Aquí explico qué datos se tratan cuando la visitas, para qué y qué puedes hacer con ellos. En corto: no hay cookies, no hay registro y la medición de visitas es anónima.",
    seoDescription: "Qué datos trata jorgegraells.com y para qué: sin cookies, sin registro y con medición de visitas anónima. Tus derechos y cómo ejercerlos.",
    sections: [
      {
        title: "Quién es el responsable",
        text: "El responsable del tratamiento soy yo, Jorge Graells. Para cualquier cuestión sobre tus datos puedes escribirme a dev.graells@gmail.com.",
      },
      {
        title: "Cookies",
        text: "Esta web no usa cookies de seguimiento ni de publicidad, y por eso no verás ningún aviso de cookies. Solo guarda en tu navegador dos preferencias que nunca salen de él: el modo claro u oscuro y, si juegas en el mundo 3D, cómo vas con la misión de los vecinos. Puedes borrarlas desde los ajustes del navegador.",
      },
      {
        title: "Medición de visitas",
        text: "Para saber qué páginas se leen uso Vercel Web Analytics. No usa cookies ni guarda tu dirección IP: cuenta las visitas con un identificador temporal que se calcula a partir de la petición y se descarta en el mismo día. Solo veo cifras agregadas (páginas vistas, país, tipo de dispositivo, navegador y web de procedencia), nunca quién eres. Las páginas de Flypet y de ANTIDOP quedan fuera de esta medición.",
      },
      {
        title: "Alojamiento",
        text: "La web está alojada en Vercel Inc., con sede en Estados Unidos. Como cualquier servidor, registra datos técnicos de cada petición, como la dirección IP y el navegador, para servir la página y protegerla de abusos. Vercel actúa como encargado del tratamiento, y la transferencia a Estados Unidos se ampara en las garantías que exige el RGPD (el Marco de Privacidad de Datos UE-EE. UU. y las cláusulas contractuales tipo).",
      },
      {
        title: "Si me escribes",
        text: "Si me escribes por correo, uso tu dirección y lo que me cuentes solo para responderte y, si hablamos de una formación o un proyecto, para preparar la propuesta. No lo uso para enviarte publicidad ni lo comparto con nadie. Lo guardo mientras dure la conversación y, si llegamos a trabajar juntos, el tiempo que obligue la ley.",
      },
      {
        title: "Boletín",
        text: "Si te suscribes, guardo tu correo, el idioma en el que te suscribiste, los temas que eliges (ciberseguridad, IA, novedades de IA, IoT e industria) y qué correos quieres: el resumen semanal, los avisos urgentes (un correo al momento cuando publico algo grave de tus temas) o los dos. Para mandar cada aviso solo a quien le interesa, el sistema prepara una lista temporal en Brevo con los suscriptores de esos temas y la borra a los pocos días. Puedes cambiar tus preferencias desde el enlace que va en cada correo. Los envíos los gestiona Brevo, una empresa con sede en Francia que actúa como encargado del tratamiento y guarda los datos en la Unión Europea. La suscripción tiene doble confirmación: no recibes nada hasta que pulsas el enlace del primer correo, y Brevo registra la fecha de esa confirmación. Brevo también anota de forma estándar si se abre el correo y qué enlaces se pulsan; solo lo miro en conjunto, para saber qué interesa. Puedes darte de baja cuando quieras con el enlace que va en cada correo, y entonces tus datos dejan de usarse para el boletín.",
      },
      {
        title: "Base legal",
        text: "La medición anónima y los registros del servidor se basan en mi interés legítimo en que la web funcione, sea segura y en saber qué contenidos resultan útiles (artículo 6.1.f del RGPD). Responder a tu correo se basa en tu propia petición y, si llega el caso, en la preparación de un contrato (artículo 6.1.b). El boletín se basa en tu consentimiento, que das al confirmar la suscripción y puedes retirar en cualquier momento (artículo 6.1.a).",
      },
      {
        title: "Tus derechos",
        text: "Puedes pedir acceso a tus datos, rectificarlos, suprimirlos, oponerte a su tratamiento, limitarlo o pedir su portabilidad escribiendo a dev.graells@gmail.com. Si crees que no he atendido bien tu petición, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).",
      },
      {
        title: "Otras webs y las apps Flypet y ANTIDOP",
        text: "Los enlaces a redes sociales y a otras webs llevan a servicios con su propia política de privacidad. Las apps Flypet y ANTIDOP tienen la suya, en jorgegraells.com/es/flypet/privacidad y jorgegraells.com/es/antidop/privacidad.",
      },
      {
        title: "Cambios",
        text: "Si cambia lo que hace la web con los datos, actualizaré antes esta página y la fecha de arriba lo reflejará.",
      },
    ],
    contact: "Para cualquier duda sobre esta política, escríbeme a:",
  },
  feed: {
    href: "/es/feed.xml",
    title: "Jorge Graells | Ciberseguridad e IA",
    description: "Guías y noticias de ciberseguridad e inteligencia artificial, con sus fuentes.",
  },
  newsletterPage: {
    href: "/es/boletin",
    tag: "BOLETÍN",
    title: "Boletín",
    intro: "Lo que publico sobre ciberseguridad, IA e IoT, en tu correo y solo de lo que te interesa. Sin publicidad y sin escribirte por escribir.",
    seoTitle: "Boletín de ciberseguridad, IA e IoT | Jorge Graells",
    seoDescription: "Suscríbete al boletín de Jorge Graells: un resumen semanal y avisos urgentes de ciberseguridad, IA e IoT, solo de los temas que elijas.",
    weeklyTitle: "Resumen semanal",
    weeklyText: "Los viernes, un correo con las noticias y guías que he publicado esa semana. Si una semana no hay nada, no te escribo.",
    alertsTitle: "Avisos urgentes",
    alertsText: "Opcional. Solo para lo que no puede esperar: un fallo que ya se está explotando o un ataque grave en el que hay que actuar ya. Un correo por noticia, en cuanto la publico.",
    topicsTitle: "Tú eliges los temas",
    topicsText: "Marca solo lo que te interesa y solo te llegará eso. Esto es lo que he publicado de cada uno:",
    privacyText: "Te pediré que lo confirmes desde tu correo, y en cada envío tienes el enlace para cambiar tus temas o darte de baja. Tu correo y tus temas se guardan en Brevo, solo para mandarte esto. Los detalles están en la",
    comingSoon: "El alta abre muy pronto. Mientras, puedes seguir lo que publico por RSS.",
    section: "Boletín",
    footer: "Alta con doble confirmación · Baja desde cualquier correo",
  },
  subscribe: {
    title: "Lo de la semana, en tu correo",
    text: "Un correo a la semana con las guías y noticias que he publicado, solo de los temas que elijas. Si una semana no hay nada, no te escribo.",
    placeholder: "tu@correo.com",
    button: "Suscribirme",
    sending: "Enviando...",
    ok: "Casi está. Te he mandado un correo para que confirmes la suscripción.",
    invalid: "Ese correo no parece válido.",
    error: "No se ha podido completar. Prueba en un rato o escríbeme.",
    note: "Te pediré confirmarlo y puedes darte de baja desde cualquier correo.",
    topicsLegend: "¿De qué quieres recibir?",
    noTopic: "Elige al menos un tema.",
    topicNames: { ciber: "Ciberseguridad", ia: "IA", novedades: "Novedades de IA", iot: "IoT e industria" },
    textChoice: "Un resumen a la semana con lo que publico y, si quieres, un aviso al momento cuando pasa algo grave. Siempre solo de los temas que elijas.",
    deliveryLegend: "¿Qué correos quieres?",
    weekly: "Resumen semanal",
    alerts: "Avisos urgentes",
    alertsHint: "Solo lo que no puede esperar: un fallo que ya se está explotando o un ataque grave en el que hay que actuar ya. Un correo por noticia, en cuanto la publico.",
    noDelivery: "Marca al menos una opción.",
    confirmed: {
      href: "/es/suscripcion-confirmada",
      title: "Suscripción confirmada",
      text: "Gracias. A partir de ahora te llegará lo que marcaste, solo de los temas que elegiste. Si algún día te sobra, en cada correo tienes el enlace para cambiar tus preferencias o darte de baja.",
      cta: "Ir a los artículos",
    },
  },
  news: {
    tag: "ÚLTIMA HORA",
    title: "News",
    subtitle: "Ciberseguridad e IA de actualidad: qué ha pasado, con fuentes, y qué hacer",
    empty: "Todavía no hay noticias publicadas.",
  },
  pager: { label: "Paginación", newer: "Más recientes", older: "Ver más", page: "Página", of: "de" },
  topics: {
    tag: "TEMA",
    label: "Temas",
    otherTopics: "Otros temas",
    rss: "RSS de este tema",
    entries: "piezas",
    empty: "Todavía no hay nada publicado de este tema.",
    allArticles: "Ver todos los artículos",
    items: {
      ciber: {
        name: "Ciberseguridad",
        slug: "ciberseguridad",
        title: "Ciberseguridad",
        intro: "Ataques, fallos explotados y estafas que afectan a empresas y personas: qué ha pasado, con sus fuentes, y qué hacer. Y guías prácticas para que tu equipo no caiga en lo de siempre.",
        seoTitle: "Noticias y guías de ciberseguridad | Jorge Graells",
        seoDescription: "Noticias y guías de ciberseguridad con fuentes: ataques, fallos explotados, parches urgentes y qué hacer en tu empresa.",
      },
      ia: {
        name: "IA",
        slug: "ia",
        title: "Inteligencia artificial",
        intro: "La IA en el trabajo y su seguridad: agentes que atacan solos, prompt injection, fugas de datos con asistentes y el AI Act, contado para quien tiene que decidir qué hacer con ello.",
        seoTitle: "IA y seguridad de la IA: noticias y guías | Jorge Graells",
        seoDescription: "Noticias y guías de inteligencia artificial y su seguridad: agentes de IA, prompt injection, fugas de datos y AI Act.",
      },
      novedades: {
        name: "Novedades de IA",
        slug: "novedades-ia",
        title: "Novedades de IA",
        intro: "Lo que va saliendo en inteligencia artificial, contado para quien lo va a usar: modelos y funciones nuevas de Claude, ChatGPT, Gemini y compañía, qué puedes hacer con ellos, en qué son buenos y en qué no. Sin humo y con fuentes.",
        seoTitle: "Novedades de IA: qué sale y para qué sirve | Jorge Graells",
        seoDescription: "Novedades de inteligencia artificial explicadas: modelos y funciones nuevas de Claude, ChatGPT y Gemini, qué puedes hacer con ellos y en qué fallan.",
      },
      iot: {
        name: "IoT e industria",
        slug: "iot",
        title: "IoT e industria",
        intro: "Seguridad de dispositivos conectados y sistemas industriales (OT/ICS): fallos explotados en equipos y plataformas IoT, ataques a infraestructuras y normativa como el Reglamento de Ciberresiliencia. Qué ha pasado, con fuentes primarias como CISA y los fabricantes, y qué revisar en planta y en red.",
        seoTitle: "Seguridad IoT y OT: noticias y guías | Jorge Graells",
        seoDescription: "Noticias de seguridad IoT, OT e industrial con fuentes: fallos explotados en dispositivos y sistemas de control, ataques a infraestructuras y qué revisar.",
      },
    },
  },
  hero: {
    greeting: "Hola, soy",
    name: "Jorge Graells",
    role: "Ingeniero de software · Industria, IA y ciberseguridad",
    tagline:
      "Pongo la inteligencia artificial a resolver problemas reales de empresa, sobre todo en industria y software regulado.",
    playable: "Mi trayectoria, en un videojuego",
    statYears: "años XP",
    statProjects: "proyectos",
    holoAlt: "Jorge Graells en holograma",
    ctaProjects: "Ver proyectos",
    ctaContact: "Hablemos",
    ctaWorld: "Entrar en el mundo virtual de Graells",
    scroll: "Desliza para explorar",
  },
  world: {
    title: "Mundo virtual de Graells",
    loading: "Generando el mundo…",
    hint: "WASD para moverte · mueve el ratón para mirar · acércate y pulsa E",
    hintTouch: "Joystick para moverte · arrastra para mirar · toca a un vecino para hablar",
    hintNear: "Pulsa E para hablar",
    hintNearTouch: "Toca para hablar",
    enterAction: "Hablar",
    close: "Volver al pueblo",
    exit: "Salir del mundo",
    escHint: "Esc · libera el ratón para salir",
    building: "Construyendo",
    greet: "¡Hola, viajero! Bienvenido a {name}. Deja que te lo cuente…",
    next: "Siguiente",
    hintUse: "Pulsa E para usar",
    hintUseTouch: "Toca para usar",
    hintRead: "Pulsa E para leer",
    hintReadTouch: "Toca para leer",
    hintOpen: "Pulsa E para abrir",
    hintOpenTouch: "Toca para abrir",
    clickToLook: "Haz clic para mirar con el ratón",
    jump: "Saltar",
    closeLabel: "Cerrar",
    goalToast: "¡Gol!",
    actions: { talk: "Hablar", use: "Usar", read: "Leer", open: "Abrir" },
    elder: {
      name: "El anciano",
      title: "El anciano del pueblo",
      intro: "Llevo aquí desde antes de la primera casa. Si quieres saber de dónde viene Jorge, escucha.",
      outro: "Eso es lo que hay hasta hoy. Si quieres hablar con él, el buzón de la plaza le llega.",
    },
    mailbox: { name: "Buzón", title: "Escríbeme" },
    board: {
      name: "Tablón",
      title: "Tablón del pueblo",
      news: "Últimas noticias",
      articles: "Últimos artículos",
      more: "Más cosas",
      training: "Formación para empresas",
      allNews: "Todas las noticias",
      allArticles: "Todos los artículos",
    },
    quest: {
      pill: "Vecinos",
      title: "Misión del pueblo",
      objective: "Habla con todos los vecinos para saber qué hace cada proyecto.",
      done: "Has hablado con todos los vecinos. Esta es la tarjeta de Jorge, por si quieres seguir la conversación fuera del juego.",
      reward: "Tarjeta de Jorge",
    },
    ball: { hint: "Anda hacia el balón para chutar" },
    plain: {
      open: "Saltar el juego",
      title: "Jorge Graells, sin videojuego",
      intro: "Lo mismo que cuenta el pueblo, en texto: proyectos, trayectoria, novedades y contacto.",
      projects: "Proyectos",
      noWebgl: "Tu navegador no puede mostrar el mundo 3D, así que aquí tienes lo mismo en texto.",
      back: "Volver al pueblo",
    },
    intro: {
      eyebrow: "Mundo virtual · un pequeño videojuego",
      title: "Bienvenido al pueblo de Graells",
      body: "Hola, soy Jorge Graells y he desarrollado un videojuego para contar mi trayectoria. Cada casa es un proyecto y su vecino te lo cuenta. El anciano de la plaza conoce mi trayectoria, en el tablón está lo último que he publicado y el buzón me llega a mí.",
      cta: "Entrar al pueblo",
      controls: [
        "Moverte: WASD o flechas",
        "Mirar: mueve el ratón (Esc lo libera)",
        "Hablar con un vecino: acércate y pulsa E",
        "Tus habilidades: tecla C",
      ],
      controlsTouch: [
        "Moverte: joystick",
        "Mirar: arrastra el dedo",
        "Hablar con un vecino: toca al vecino",
        "Tus habilidades: botón ⬡",
      ],
    },
    status: {
      open: "Habilidades",
      title: "STATUS",
      playerClass: "Ingeniero de software · Industria, IA y ciberseguridad",
      level: "Nivel 8 · más de 8 años de experiencia",
      epithet: "De la idea al MVP en producción",
      equipmentLabel: "Herramientas",
      attributes: [
        { name: "IA & LLMs", value: 92 },
        { name: "Full-Stack", value: 90 },
        { name: "C++ industrial", value: 88 },
        { name: "Ciberseguridad", value: 85 },
        { name: "Producto & MVP", value: 84 },
        { name: "Compliance EU", value: 82 },
      ],
      equipment: [
        { slot: "Web", items: "Next.js · React · TypeScript" },
        { slot: "IA", items: "LLMs · RAG · Agentes" },
        { slot: "Industrial", items: "C++ · Kotlin · RS-232" },
        { slot: "Cyber", items: "FortiGate · Entra ID" },
      ],
    },
    personal: {
      library: "Biblioteca",
      geek: "Zona friki",
      libraryTitle: "Biblioteca de Jorge",
      libraryLines: [
        "Estos son los libros que recomiendo. A mí me marcaron de verdad, tanto en lo personal como en lo profesional.",
        "Can't Hurt Me y Never Finished, de David Goggins: disciplina, cabeza dura y seguir cuando todo te pide parar.",
        "Shoe Dog, de Phil Knight: cómo se levantó Nike desde cero, con todos sus tropiezos por el camino.",
        "Principios, de Ray Dalio: una forma clara de tomar decisiones y aprender de los propios errores.",
        "De cero a uno, de Peter Thiel: cómo crear algo realmente nuevo en vez de copiar lo que ya existe.",
      ],
    },
    theme: {
      toOverworld: "Modo overworld",
      toVoxel: "Modo voxel",
    },
  },
  about: {
    title: "Sobre mí",
    paragraphs: [
      "Llevo más de ocho años construyendo software y me muevo entre tres mundos que casi nunca se cruzan: la industria, la ciberseguridad y la inteligencia artificial. En el día a día construyo un software de inspección de vehículos escrito en C++ que funciona en talleres y estaciones de varios países. Es código que no se puede caer, y eso enseña a construir con cuidado.",
      "Me gusta llevar un producto de principio a fin, desde la primera idea hasta verlo funcionando en producción. La IA que hago va por ahí: RAG, agentes y modelos de lenguaje puestos a resolver cosas reales, como encontrar información en los documentos de una empresa o automatizar tareas que nadie quiere hacer. Y como sé lo fácil que es meter la pata con estas herramientas, también enseño a usarlas con cabeza: en el blog cuento lo que pasa en ciberseguridad e IA, siempre con fuentes, y en las formaciones lo llevo a los equipos de empresa.",
      "Soy autodidacta y muy curioso: si algo me interesa, no paro hasta entender cómo funciona por dentro. Ahora mismo eso es la IA: empecé a usarla cuando aún estaba en beta y desde entonces no ha pasado un día sin que la use y aprenda algo nuevo. Y de los videojuegos, que me acompañan desde siempre, sale la idea que hay detrás de casi todo lo que hago: que hasta lo más rutinario pueda ser divertido y motivante, como un juego. Esta web es un primer ejemplo.",
    ],
  },
  projects: {
    title: "Proyectos",
    subtitle: "Cosas que he construido",
    highlightLabel: "Lo mejor",
    items: [
      {
        slug: "workleveling",
        name: "WorkLeveling",
        tagline: "Gamifica el trabajo con mecánicas RPG",
        description:
          "SaaS B2B que convierte el progreso del equipo en niveles, XP y quests para subir la motivación y hacer visible el avance del día a día. Nace de algo que conozco bien: esforzarte un montón y no sentir que avanzas.",
        role: "Fundador y desarrollador único",
        highlight:
          "Piloto real en producción con un equipo de software, en uso diario desde hace meses.",
        tech: ["Next.js 15", "React 19", "Prisma", "Supabase", "Clerk"],
        status: "En piloto",
        links: [
          { label: "workleveling.com", href: "https://workleveling.com" },
          { label: "workleveling.app", href: "https://workleveling.app" },
        ],
      },
      {
        slug: "flypet",
        name: "Flypet",
        tagline: "Esta mascota tiene cerebro. En serio.",
        description:
          "App para Android con una mosca de la fruta de mascota. Qué hace en cada momento lo decide una simulación, en tu propio móvil, de las 165.122 neuronas del sistema nervioso de una mosca macho real. Anda, se acicala, come de la fruta que le pones y duerme de noche. Si le acercas el dedo y lo ve venir, huye. Un botón te enseña por qué ha hecho lo que ha hecho: qué notó y qué neuronas se activaron. Puedes ver su cerebro en directo, con cada neurona encendiéndose al disparar, y en el laboratorio apagar familias de neuronas y hacer experimentos guiados.",
        role: "Creador",
        highlight:
          "El cerebro de la mosca es el conectoma real MaleCNS v1.0 (Janelia Research Campus y colaboradores, CC BY 4.0). Janelia no participa en esta app ni la respalda.",
        tech: ["Godot 4", "C++", "Android", "Conectoma MaleCNS"],
        status: "En prueba cerrada",
        links: [{ label: "Ver Flypet", href: "/es/flypet" }],
      },
      {
        slug: "echogeo",
        name: "EchoGEO",
        tagline: "¿Tu marca aparece en las respuestas de la IA?",
        description:
          "Mide la visibilidad de una marca dentro de ChatGPT, Perplexity y Gemini, y devuelve un score con acciones concretas para salir citado en las respuestas de IA.",
        role: "Fundador y desarrollador",
        highlight:
          "Motor de scoring determinista propio sobre 3+ motores de IA, con auditoría de citas y checks on-page automáticos.",
        tech: ["Next.js", "SERP / AI APIs", "Scoring engine"],
        status: "En construcción",
      },
      {
        slug: "antidop",
        name: "ANTIDOP",
        tagline: "Rompe el bucle de la dopamina",
        description:
          "App Android que bloquea en tiempo real las apps y webs que te roban el tiempo, en el instante exacto en que intentas abrirlas: un aviso a pantalla completa te muestra tu personaje y un mensaje que tú mismo te escribiste, y eliges resistir o rendirte. Es también un juego de rol en píxeles en el que el personaje solo crece con lo que el móvil mide. Con reto diario, rutina opcional y diario de progreso.",
        role: "Fundador y desarrollador",
        highlight:
          "Bloqueo nativo en dos capas con servicios propios en Kotlin (apps y navegador). Privacidad radical, cero telemetría y cero tracking, pensada para usarse lo mínimo posible: una app para usar menos el móvil no debería engancharte ella.",
        tech: ["React Native + Expo", "TypeScript", "Kotlin", "Android"],
        status: "En pruebas",
        links: [{ label: "Ver ANTIDOP", href: "/es/antidop" }],
      },
      {
        slug: "yaiwell",
        name: "Yaiwell",
        tagline: "Belleza, bienestar y deporte para reservar ya",
        description:
          "Marketplace web de belleza, estética, bienestar y deporte pensado para una pregunta concreta: ¿quién tiene un hueco hoy cerca de mí? Buscas en el mapa o en la lista, eliges profesional y reservas sin llamadas ni mensajes. Cada negocio pasa la revisión de una persona antes de publicarse, y solo puede valorar quien ha recibido el servicio. A los negocios les da un panel con calendario, equipo y horarios, y les deja volver a ofrecer con descuento una hora que se ha quedado libre. Aún no ha salido.",
        role: "Socio y desarrollador",
        highlight:
          "Buscador geográfico y de texto sobre la propia base de datos, sin APIs externas, y cinco idiomas pensados para el turismo europeo.",
        tech: ["Next.js 16", "React 19", "Prisma", "Supabase + PostGIS", "Clerk", "Stripe Connect"],
        status: "Aún sin lanzar",
        links: [{ label: "yaiwell.app", href: "https://www.yaiwell.app" }],
      },
    ],
  },
  skills: {
    title: "Stack",
    groups: [
      {
        name: "Inteligencia Artificial",
        items: [
          "LLMs: Gemini, Claude, OpenAI",
          "RAG y context caching",
          "Agentes",
          "Embeddings y fine-tuning",
          "IA integrada en producto real",
        ],
      },
      {
        name: "Web y móvil",
        items: [
          "Next.js 15 · React 19",
          "React Native (Android)",
          "Node · Prisma · Supabase",
          "Stripe · Clerk",
          "Mapbox · Vercel",
        ],
      },
      {
        name: "Industrial / Sistemas",
        items: [
          "C++ Builder / VCL",
          "Protocolos serie RS-232",
          "Equipos de inspección de vehículos",
          "Integración de hardware real",
          "Migración de servidores",
        ],
      },
      {
        name: "Cyber / Infra",
        items: [
          "FortiGate",
          "Microsoft Entra ID",
          "ThreatLocker",
          "VLAN / networking",
          "EU Cyber Resilience Act",
        ],
      },
      {
        name: "Lenguajes",
        items: [
          "JavaScript · TypeScript",
          "HTML · CSS",
          "PHP · Kotlin",
          "C · C++ · C#",
          "SQL · PostgreSQL · SQLite",
        ],
      },
    ],
  },
  journey: {
    title: "Trayectoria",
    items: [
      {
        period: "2018 - hoy",
        title: "Full-Stack Developer & IT/Cyber Lead",
        description:
          "Desarrollador principal de un software de inspección de vehículos en C++ usado en varios países. Apps Android en React Native, plataforma web de gestión de stock, seguridad de servidores y migración completa de infraestructura. Representación en eventos internacionales como CloudFest y MSP Global.",
      },
      {
        period: "2017 - 2018",
        title: "Developer en BOSCH",
        description:
          "Implantación de Industria 4.0 en planta: automatización, formación interna y scripts de eficiencia. Prácticas finalizadas con carta de recomendación personalizada.",
      },
      {
        period: "Formación",
        title: "Ingeniería Informática (UOC)",
        description:
          "Grado en curso en la Universitat Oberta de Catalunya. CFGS de Desarrollo de Aplicaciones Multiplataforma (EDUCEM, 2016 - 2018).",
      },
    ],
  },
  contact: {
    title: "¿Construimos algo juntos?",
    text: "Si tienes un proyecto en mente, quieres colaborar o solo te apetece hablar de IA, escríbeme.",
    cta: "Escríbeme",
  },
  footer: { rights: "Hecho con Next.js y Three.js", rss: "RSS" },
  theme: {
    toLight: "Claro",
    toDark: "Oscuro",
    toLightLabel: "Cambiar a modo claro",
    toDarkLabel: "Cambiar a modo oscuro",
  },
  dossier: {
    file: "Expediente JG",
    classification: "Clasificación: público",
    folio: "Folio",
    of: "de",
    switchLocale: "Switch to English",
    subject: {
      section: "Ficha del sujeto",
      stamp: "Desclasificado",
      stampSub: "Uso público · 2026",
      greeting: "Hola, soy",
      photoCaption: "Fotografía 1. El sujeto, tramado a un bit.",
      photoAlt: "Retrato de Jorge Graells en blanco y negro, tramado a un bit",
      fields: {
        name: "Nombre",
        occupation: "Ocupación",
        specialty: "Especialidad",
        phone: "Teléfono",
        address: "Domicilio",
        contact: "Contacto autorizado",
      },
      specialtyValue: "IA aplicada a industria y software regulado",
      withheld: "retirado",
      withheldLabel: "Dato retirado: no se publica",
      phoneTip: "Retirado. Los datos personales no se publican.",
      addressTip: "Retirado. Basta con saber que es España.",
      summary: "Resumen",
      footer: "Redactado por el propio sujeto",
    },
    report: {
      section: "Informe",
      title: "Informe",
      beforeCompany:
        "Soy ingeniero de software y llevo más de ocho años dedicándome a esto. Construyo el software de inspección de vehículos de una empresa",
      afterCompany: ", escrito en C++ y funcionando en talleres y estaciones de varios países.",
      second: "Me muevo entre tres mundos que no suelen ir juntos: el software industrial, la ciberseguridad y la web moderna.",
      companyLabel: "Nombre de la empresa retirado",
      companyTip: "El nombre de la empresa no se publica.",
      capabilities: "Capacidades acreditadas",
      capabilityItems: [
        { label: "IA.", text: "LLMs (Gemini, Claude, OpenAI), RAG y context caching, agentes, embeddings y fine-tuning." },
        { label: "Web y móvil.", text: "Next.js, React Native, Node, Prisma, Supabase." },
        { label: "Industrial.", text: "C++ Builder, protocolos serie RS-232, equipos de inspección de vehículos." },
        { label: "Seguridad.", text: "Más de 5 años como responsable de seguridad informática en una empresa industrial." },
      ],
      footer: "Revisado",
    },
    proof: {
      section: "Prueba interactiva",
      title: "Lo que ve cada nivel",
      intro:
        "Un asistente de IA responde con los documentos de la empresa (RAG). La pregunta es la misma; cambia quién la hace y dónde se aplica el permiso. Datos ficticios.",
      levelLegend: "Nivel de quien pregunta",
      levels: ["Público", "Interno", "Confidencial"],
      modeLegend: "El permiso se aplica",
      modeRedact: "Tachando la respuesta",
      modeFilter: "Filtrando la búsqueda",
      questionLabel: "Pregunta",
      question: "¿Quién firmó la última revisión del frenómetro de la línea 2 y con qué tolerancia está calibrado?",
      answerLabel: "Respuesta del asistente",
      fragmentsLabel: "Fragmentos que lee el modelo",
      inContext: "dentro del contexto",
      outContext: "fuera, filtrado",
      reserved: "Contenido reservado a nivel",
      fragments: [
        { name: "Manual MT-23, cap. 4", text: "Procedimiento de calibración del frenómetro." },
        { name: "Registro de revisiones", text: "Línea 2 · 14 de octubre · tolerancia ±2 %." },
        { name: "Hoja de firmas", text: "Firma: técnico B., turno de noche." },
      ],
      answer: {
        a1: "La última revisión del frenómetro de la línea 2 es del ",
        date: "14 de octubre",
        a2: ". La firmó ",
        who: "el técnico B.",
        a3: " Está calibrado con una tolerancia de ",
        tolerance: "±2 %",
        a4: ", según el manual ",
        manual: "MT-23",
        a5: ", capítulo 4.",
        catDate: "Fecha · nivel interno",
        catWho: "Persona · nivel confidencial",
        catTolerance: "Dato técnico · nivel interno",
        redactedLabel: "Tachado",
        leak: "Por si te sirve: es el mismo compañero del turno de noche que abrió la incidencia de septiembre.",
        leakNote:
          "Fuga por paráfrasis. El nombre está tachado, pero el fragmento estaba en el contexto y el modelo lo describe con otras palabras.",
        noAccess: "No encuentro registros de revisión entre los documentos a los que tienes acceso.",
        publicOnly: "El procedimiento de calibración está en el manual MT-23, capítulo 4.",
        noLeak: "Sin fuga posible: los fragmentos de nivel superior nunca llegaron al modelo.",
      },
      footer: "Conclusión: si un fragmento entra en el contexto, el modelo puede contarlo con otras palabras",
    },
    annexes: {
      section: "Anexos",
      title: "Anexos: proyectos",
      mediaLabel: "Estado y medios",
      readMore: "Leer más",
      note: "Cada anexo es también una casa en el mundo virtual de Graells.",
      footer: "Anexos",
    },
    background: {
      section: "Antecedentes",
      title: "Antecedentes",
      margin: "Nota: las etapas cerradas se imprimen como una copia de varias generaciones. Lo que sigue abierto se lee limpio.",
      training: "Sesiones de formación",
      sessionLabel: "Sesión",
      trainingCta: "Ver las formaciones",
      footer: "Para plantillas sin base técnica",
    },
    record: {
      section: "Artículos y news",
      title: "Artículos y news",
      received: "Recibido",
      news: "News",
      guide: "Artículo",
      all: "Ver todos los artículos",
    },
    close: {
      title: "Cierre del expediente",
      text: "Si algo de esto se parece a un problema de tu empresa, escríbeme y lo vemos en una llamada corta.",
      social: "En redes: @DevGraells",
      footer: "Fin del expediente",
    },
    pages: { home: "Expediente", blog: "Artículos", news: "News", training: "Formación", newsletter: "Boletín", contact: "Contacto" },
    ledger: {
      blogSection: "Artículos",
      newsSection: "News",
      entries: "entradas",
      footer: "Ordenado de más reciente a más antiguo",
    },
    newspaper: { name: "The Graells Times", issue: "N.º", more: "Sigue en la noticia completa" },
    article: {
      section: "Documento",
      news: "News",
      guide: "Artículo",
      fields: {
        type: "Tipo",
        author: "Autor",
        date: "Fecha",
        updated: "Actualizado",
        reading: "Lectura",
        subjects: "Materias",
      },
      summary: "Resumen",
      received: "Recibido",
      sources: "Fuente",
      related: "Documentos relacionados",
      back: "Volver a artículos",
      backNews: "Volver a news",
      end: "Fin del documento",
    },
    trainingPage: {
      section: "Formación para empresas",
      credentials: "Quién la imparte",
      program: "Programa",
      photos: "Fotografías de una sesión",
      photoLabel: "Fotografía",
      statements: "Declaraciones de asistentes",
      footer: "El precio final se cierra en una llamada corta",
    },
    aboutPage: { section: "Ficha completa del sujeto", report: "Informe", channels: "Canales autorizados" },
    editorialPage: { section: "Normas de publicación", clause: "Cláusula", footer: "Fin de las normas" },
    privacyPage: { section: "Tratamiento de datos", clause: "Apartado", footer: "Fin de la política" },
  },
};

const en: Dictionary = {
  nav: {
    about: "About",
    projects: "Projects",
    skills: "Stack",
    journey: "Journey",
    training: "Training",
    blog: "Articles",
    news: "News",
    newsletter: "Newsletter",
    contact: "Contact",
  },
  training: {
    tag: "SKILL TREE",
    title: "Corporate training",
    intro:
      "Cybersecurity and artificial intelligence explained so the whole team gets it, not just the technical staff. Today they're as essential as knowing how to use email, and most incidents start with a person, not a server.",
    authority:
      "I've spent over 5 years as the IT security lead of an industrial company, detecting and stopping real attacks, and I build AI assistants that work with a company's full knowledge. What I teach in these sessions is what I apply every day, and I have already trained teams like Rodmu's in AI and cybersecurity.",
    citedBy: {
      label: "Cited by",
      note: "as a source on industrial security",
      sources: [
        { name: "Viakoo", url: "https://www.viakoo.com/blog/daily-ot-security-news-november-08-2026/" },
        { name: "Security Boulevard", url: "https://securityboulevard.com/2026/11/daily-ot-security-news-november-08-2026/" },
      ],
    },
    articlesTitle: "From the blog",
    photosTitle: "What a session looks like",
    photosCaption:
      "Cybersecurity training for the full staff of an industrial company: common threats, phishing and social engineering.",
    photoAlts: [
      "Jorge Graells delivering a cybersecurity training session to a company's staff, pointing at a slide about common threats: phishing, ransomware and social engineering",
      "Full training room during a corporate cybersecurity session delivered by Jorge Graells",
    ],
    testimonials: [
      {
        quote:
          "You can tell you put a lot of time into preparing this training, and companies really need it. Congratulations on a great job!",
        name: "F. C.",
        role: "Business Development Manager",
      },
      {
        quote: "A really interesting talk. Thanks, Jorge!",
        name: "M. P.",
        role: "Director of Operations",
      },
    ],
    courses: [
      {
        name: "Cybersecurity",
        tagline: "So nobody on your team becomes the way in",
        bullets: [
          "Phishing and scams: spotting them before the click",
          "Passwords, access and two-factor without the pain",
          "Good day-to-day habits: email, wifi, phone, remote work",
          "What to do (and not do) when something feels off",
          "Real cases of attacks detected and stopped",
        ],
      },
      {
        name: "Artificial Intelligence",
        tagline: "Get real value out of it without slipping up",
        bullets: [
          "What AI can and can't do today",
          "Using it without leaking company data",
          "Useful prompts for real tasks in each role",
          "Risks: hallucinations, privacy and overreliance",
          "Concrete opportunities per department",
        ],
      },
    ],
    combinedNote:
      "Want both? There's a combined format covering the essentials of the two in a single 3-hour session.",
    formatsTitle: "Formats and indicative rates",
    formats: [
      {
        name: "2-hour session",
        detail: "one training, cybersecurity or AI",
        price: "from €300",
      },
      {
        name: "3-hour combined session",
        detail: "cybersecurity + AI in one block",
        price: "from €500",
      },
      {
        name: "3-session pack",
        detail: "for large teams or per department",
        price: "from €1,200",
      },
      {
        name: "Private one-to-one session",
        detail: "personal protection against AI risks",
        price: "from €200",
      },
    ],
    priceNote:
      "The final price depends on team size, format and number of sessions. We settle it on a 10-15 minute call, no strings attached.",
    cta: "Book a call",
    teaser:
      "Cybersecurity and AI training for the whole team, not just the technical people. Good practices, real risks and how to get value out of AI without slipping up.",
    teaserCta: "See the trainings",
  },
  blog: {
    title: "Articles",
    subtitle: "Notes on AI, development and visibility",
    tag: "DEV LOG",
    readMore: "Read article",
    back: "Back to articles",
    minRead: "min read",
    updated: "Updated",
    by: "By",
    newsBadge: "News",
    empty: "No articles published yet.",
    related: "Keep reading",
    share: "Share",
    copied: "Link copied",
  },
  aboutPage: {
    href: "/en/about",
    tag: "PROFILE",
    title: "About me",
    headline: "Software engineer specialising in industry, AI and cybersecurity, and trainer for companies.",
    journeyTitle: "Career",
    trainingTitle: "Training delivered",
    trainingItems: [
      "Cybersecurity for the full staff of an industrial company.",
      "Artificial intelligence and cybersecurity for the staff of Rodmu.",
    ],
    trainingCta: "See the training",
    writingTitle: "What I write",
    writingText: "On the blog I write guides and news about cybersecurity and artificial intelligence, for companies and for anyone who uses technology every day. Every fact comes with its source.",
    editorialLink: "How I work: editorial policy",
    elsewhereTitle: "Find me",
  },
  editorial: {
    href: "/en/editorial-policy",
    tag: "TRANSPARENCY",
    title: "Editorial policy",
    intro: "The articles and news here are written by Jorge Graells. This is how they're prepared, where the facts come from and what to do if you spot a mistake.",
    sections: [
      {
        title: "Who writes",
        text: "Everything published here goes out under my name and my responsibility. I write about what I know first-hand: cybersecurity, applied artificial intelligence and software development.",
      },
      {
        title: "Where the facts come from",
        text: "Every fact, figure or quote comes from a source you can check, and I link it in the text itself. Whenever it exists, I use the original source: the affected company's statement, the authority's advisory (INCIBE, CISA, FBI...) or the official document. If something can't be verified, it isn't published.",
      },
      {
        title: "How news is handled",
        text: "In news pieces I separate what's confirmed from what isn't known yet, and I don't attribute an attack to any person, group or country unless an official source has done so first. When there's news, I update the piece and the update date appears at the top.",
      },
      {
        title: "Tools",
        text: "I use digital tools, including artificial intelligence, to monitor sources, spot events and prepare drafts. None of them replaces checking: facts are verified against the original source before publishing.",
      },
      {
        title: "Independence",
        text: "I don't publish sponsored content or charge to appear in an article. When a piece mentions my training it's because the topic is related, and it's clear they're mine.",
      },
    ],
    contact: "If you find a mistake or something that has changed, write to me. I'll review it and, where appropriate, correct it as soon as possible, and the update date will reflect it:",
  },
  privacy: {
    href: "/en/privacy",
    tag: "PRIVACY",
    title: "Privacy policy",
    updated: "Last updated: 25 November 2026",
    intro: "This website belongs to Jorge Graells. This page explains what data is processed when you visit, what for, and what you can do about it. In short: no cookies, no sign-up, and visits are measured anonymously.",
    seoDescription: "What data jorgegraells.com processes and why: no cookies, no sign-up and anonymous visit counts. Your rights and how to use them.",
    sections: [
      {
        title: "Who is responsible",
        text: "I'm the data controller, Jorge Graells. For anything about your data you can write to me at dev.graells@gmail.com.",
      },
      {
        title: "Cookies",
        text: "This website doesn't use tracking or advertising cookies, which is why you won't see a cookie banner. It only keeps two preferences in your browser, and they never leave it: light or dark mode and, if you play the 3D world, your progress on the neighbours quest. You can clear them from your browser settings.",
      },
      {
        title: "Visit measurement",
        text: "To know which pages get read I use Vercel Web Analytics. It doesn't use cookies or store your IP address: it counts visits with a temporary identifier worked out from the request and discarded the same day. I only see aggregated figures (page views, country, device type, browser and referring site), never who you are. The Flypet and ANTIDOP pages are left out of this measurement.",
      },
      {
        title: "Hosting",
        text: "The website is hosted by Vercel Inc., based in the United States. Like any server, it logs technical data for each request, such as the IP address and browser, to serve the page and protect it from abuse. Vercel acts as a data processor, and the transfer to the United States relies on the safeguards required by the GDPR (the EU-US Data Privacy Framework and standard contractual clauses).",
      },
      {
        title: "If you write to me",
        text: "If you email me, I use your address and whatever you tell me only to reply and, if we talk about training or a project, to prepare a proposal. I don't use it to send you marketing and I don't share it with anyone. I keep it while the conversation lasts and, if we end up working together, for as long as the law requires.",
      },
      {
        title: "Newsletter",
        text: "If you subscribe, I keep your email address, the language you signed up in, the topics you pick (cybersecurity, AI, AI releases, IoT and industrial) and which emails you want: the weekly roundup, urgent alerts (one email straight away when I publish something serious on your topics) or both. To send each alert only to the people it's for, the system builds a temporary list in Brevo with the subscribers of those topics and deletes it a few days later. You can change your preferences from the link in every email. Sending is handled by Brevo, a company based in France that acts as a data processor and stores the data in the European Union. Subscribing takes a double confirmation: you get nothing until you click the link in the first email, and Brevo records when you confirmed. Brevo also records, as standard, whether an email is opened and which links are clicked; I only look at it in aggregate, to see what's of interest. You can unsubscribe whenever you like with the link in every email, and your data then stops being used for the newsletter.",
      },
      {
        title: "Legal basis",
        text: "Anonymous measurement and server logs rely on my legitimate interest in keeping the website working and secure and in knowing which content is useful (Article 6(1)(f) GDPR). Replying to your email relies on your own request and, where it applies, on steps prior to a contract (Article 6(1)(b)). The newsletter relies on your consent, given when you confirm the subscription and withdrawable at any time (Article 6(1)(a)).",
      },
      {
        title: "Your rights",
        text: "You can ask to access, correct or delete your data, object to or restrict its processing, or ask for portability by writing to dev.graells@gmail.com. If you think I haven't handled your request properly, you can complain to the Spanish Data Protection Agency (aepd.es).",
      },
      {
        title: "Other websites and the Flypet and ANTIDOP apps",
        text: "Links to social networks and other websites lead to services with their own privacy policies. The Flypet and ANTIDOP apps each have their own, at jorgegraells.com/en/flypet/privacidad and jorgegraells.com/en/antidop/privacidad.",
      },
      {
        title: "Changes",
        text: "If what this website does with data changes, I'll update this page first and the date above will show it.",
      },
    ],
    contact: "For any question about this policy, write to me at:",
  },
  feed: {
    href: "/en/feed.xml",
    title: "Jorge Graells | Cybersecurity and AI",
    description: "Cybersecurity and artificial intelligence guides and news, with their sources.",
  },
  newsletterPage: {
    href: "/en/newsletter",
    tag: "NEWSLETTER",
    title: "Newsletter",
    intro: "What I publish on cybersecurity, AI and IoT, in your inbox and only on what you care about. No ads, and I won't write just for the sake of it.",
    seoTitle: "Cybersecurity, AI and IoT newsletter | Jorge Graells",
    seoDescription: "Subscribe to Jorge Graells' newsletter: a weekly summary and urgent alerts on cybersecurity, AI and IoT, only on the topics you pick.",
    weeklyTitle: "Weekly summary",
    weeklyText: "On Fridays, one email with the news and guides I published that week. If there's nothing in a week, I don't write.",
    alertsTitle: "Urgent alerts",
    alertsText: "Optional. Only for what can't wait: a flaw that's already being exploited or a serious attack where you need to act now. One email per story, as soon as I publish it.",
    topicsTitle: "You pick the topics",
    topicsText: "Tick only what you care about and that's all you'll get. Here's what I've published on each:",
    privacyText: "I'll ask you to confirm from your inbox, and every email has a link to change your topics or unsubscribe. Your email and topics are stored at Brevo, only to send you this. The details are in the",
    comingSoon: "Sign-up opens very soon. In the meantime, you can follow what I publish via RSS.",
    section: "Newsletter",
    footer: "Double opt-in · Unsubscribe from any email",
  },
  subscribe: {
    title: "The week's posts, in your inbox",
    text: "One email a week with the guides and news I've published, only on the topics you pick. If there's nothing that week, I won't write.",
    placeholder: "you@email.com",
    button: "Subscribe",
    sending: "Sending...",
    ok: "Almost there. I've sent you an email to confirm your subscription.",
    invalid: "That email doesn't look right.",
    error: "That didn't work. Try again in a while or write to me.",
    note: "You'll be asked to confirm, and you can unsubscribe from any email.",
    topicsLegend: "What do you want to hear about?",
    noTopic: "Pick at least one topic.",
    topicNames: { ciber: "Cybersecurity", ia: "AI", novedades: "AI releases", iot: "IoT and industrial" },
    textChoice: "A weekly roundup of what I publish and, if you want, an alert straight away when something serious happens. Always only on the topics you pick.",
    deliveryLegend: "Which emails do you want?",
    weekly: "Weekly roundup",
    alerts: "Urgent alerts",
    alertsHint: "Only what can't wait: a flaw that's already being exploited or a major attack where you need to act now. One email per story, as soon as I publish it.",
    noDelivery: "Tick at least one option.",
    confirmed: {
      href: "/en/subscribed",
      title: "Subscription confirmed",
      text: "Thanks. From now on you'll get what you ticked, only on the topics you picked. If you ever want out, every email has a link to change your preferences or unsubscribe.",
      cta: "Go to the articles",
    },
  },
  news: {
    tag: "BREAKING",
    title: "News",
    subtitle: "Cybersecurity and AI news: what happened, with sources, and what to do",
    empty: "No news published yet.",
  },
  pager: { label: "Pagination", newer: "Newer", older: "See more", page: "Page", of: "of" },
  topics: {
    tag: "TOPIC",
    label: "Topics",
    otherTopics: "Other topics",
    rss: "RSS for this topic",
    entries: "posts",
    empty: "Nothing published on this topic yet.",
    allArticles: "See all articles",
    items: {
      ciber: {
        name: "Cybersecurity",
        slug: "cybersecurity",
        title: "Cybersecurity",
        intro: "Attacks, exploited flaws and scams hitting companies and people: what happened, with sources, and what to do. Plus practical guides so your team doesn't fall for the usual tricks.",
        seoTitle: "Cybersecurity news and guides | Jorge Graells",
        seoDescription: "Cybersecurity news and guides with sources: attacks, exploited flaws, urgent patches and what to do at your company.",
      },
      ia: {
        name: "AI",
        slug: "ai",
        title: "Artificial intelligence",
        intro: "AI at work and its security: agents that attack on their own, prompt injection, data leaks through assistants and the AI Act, written for the people who have to decide what to do about it.",
        seoTitle: "AI and AI security: news and guides | Jorge Graells",
        seoDescription: "Artificial intelligence news and guides, and how to secure it: AI agents, prompt injection, data leaks and the AI Act.",
      },
      novedades: {
        name: "AI releases",
        slug: "ai-releases",
        title: "AI releases",
        intro: "What's coming out in artificial intelligence, written for the people who'll use it: new models and features from Claude, ChatGPT, Gemini and the rest, what you can do with them, what they're good at and what they're not. No hype, with sources.",
        seoTitle: "AI releases: what's new and what it's for | Jorge Graells",
        seoDescription: "New AI releases explained: new models and features from Claude, ChatGPT and Gemini, what you can do with them and where they fall short.",
      },
      iot: {
        name: "IoT and industrial",
        slug: "iot",
        title: "IoT and industrial",
        intro: "Security of connected devices and industrial systems (OT/ICS): exploited flaws in IoT devices and platforms, attacks on infrastructure and rules such as the EU Cyber Resilience Act. What happened, with primary sources like CISA and the vendors, and what to check on the plant floor and on the network.",
        seoTitle: "IoT and OT security: news and guides | Jorge Graells",
        seoDescription: "IoT, OT and industrial security news with sources: exploited flaws in devices and control systems, attacks on infrastructure and what to check.",
      },
    },
  },
  hero: {
    greeting: "Hi, I'm",
    name: "Jorge Graells",
    role: "Software engineer · Industry, AI & cybersecurity",
    tagline:
      "I put artificial intelligence to work on real business problems, mostly in industry and regulated software.",
    playable: "My career, as a videogame",
    statYears: "years XP",
    statProjects: "projects",
    holoAlt: "Jorge Graells as a hologram",
    ctaProjects: "View projects",
    ctaContact: "Let's talk",
    ctaWorld: "Enter Graells' virtual world",
    scroll: "Scroll to explore",
  },
  world: {
    title: "Graells' virtual world",
    loading: "Generating the world…",
    hint: "WASD to move · move the mouse to look · walk up and press E",
    hintTouch: "Joystick to move · drag to look · tap a villager to talk",
    hintNear: "Press E to talk",
    hintNearTouch: "Tap to talk",
    enterAction: "Talk",
    close: "Back to the village",
    exit: "Leave the world",
    escHint: "Esc · free the mouse to exit",
    building: "Building",
    greet: "Hi, traveler! Welcome to {name}. Let me tell you about it…",
    next: "Next",
    hintUse: "Press E to use",
    hintUseTouch: "Tap to use",
    hintRead: "Press E to read",
    hintReadTouch: "Tap to read",
    hintOpen: "Press E to open",
    hintOpenTouch: "Tap to open",
    clickToLook: "Click to look around with the mouse",
    jump: "Jump",
    closeLabel: "Close",
    goalToast: "Goal!",
    actions: { talk: "Talk", use: "Use", read: "Read", open: "Open" },
    elder: {
      name: "The elder",
      title: "The village elder",
      intro: "I've been here since before the first house. If you want to know where Jorge comes from, listen.",
      outro: "That's all so far. If you want to talk to him, the mailbox in the square reaches him.",
    },
    mailbox: { name: "Mailbox", title: "Write to me" },
    board: {
      name: "Noticeboard",
      title: "Village noticeboard",
      news: "Latest news",
      articles: "Latest articles",
      more: "More",
      training: "Training for companies",
      allNews: "All news",
      allArticles: "All articles",
    },
    quest: {
      pill: "Villagers",
      title: "Village quest",
      objective: "Talk to every villager to find out what each project does.",
      done: "You've talked to every villager. Here's Jorge's card, in case you want to carry on the conversation outside the game.",
      reward: "Jorge's card",
    },
    ball: { hint: "Walk into the ball to kick it" },
    plain: {
      open: "Skip the game",
      title: "Jorge Graells, without the videogame",
      intro: "Everything the village tells you, as text: projects, career, what's new and how to get in touch.",
      projects: "Projects",
      noWebgl: "Your browser can't display the 3D world, so here's the same thing as text.",
      back: "Back to the village",
    },
    intro: {
      eyebrow: "Virtual world · a little videogame",
      title: "Welcome to Graells' village",
      body: "Hi, I'm Jorge Graells and I built a videogame to tell the story of my career. Every house is a project and its villager tells you about it. The elder in the square knows my career, the noticeboard has my latest posts and the mailbox reaches me directly.",
      cta: "Enter the village",
      controls: [
        "Move: WASD or arrows",
        "Look around: move the mouse (Esc frees it)",
        "Talk to a villager: walk up and press E",
        "Your skills: press C",
      ],
      controlsTouch: [
        "Move: joystick",
        "Look around: drag your finger",
        "Talk to a villager: tap the villager",
        "Your skills: ⬡ button",
      ],
    },
    status: {
      open: "Skills",
      title: "STATUS",
      playerClass: "Software engineer · Industry, AI & cybersecurity",
      level: "Level 8 · 8+ years of experience",
      epithet: "From idea to MVP in production",
      equipmentLabel: "Toolbox",
      attributes: [
        { name: "AI & LLMs", value: 92 },
        { name: "Full-Stack", value: 90 },
        { name: "Industrial C++", value: 88 },
        { name: "Cybersecurity", value: 85 },
        { name: "Product & MVP", value: 84 },
        { name: "EU Compliance", value: 82 },
      ],
      equipment: [
        { slot: "Web", items: "Next.js · React · TypeScript" },
        { slot: "AI", items: "LLMs · RAG · Agents" },
        { slot: "Industrial", items: "C++ · Kotlin · RS-232" },
        { slot: "Cyber", items: "FortiGate · Entra ID" },
      ],
    },
    personal: {
      library: "Library",
      geek: "Geek corner",
      libraryTitle: "Jorge's library",
      libraryLines: [
        "These are the books I recommend. They genuinely shaped me, both personally and professionally.",
        "Can't Hurt Me and Never Finished, by David Goggins: discipline, mental toughness and pushing on when everything tells you to stop.",
        "Shoe Dog, by Phil Knight: how Nike was built from nothing, stumbles and all.",
        "Principles, by Ray Dalio: a clear way to make decisions and learn from your own mistakes.",
        "Zero to One, by Peter Thiel: how to create something truly new instead of copying what already exists.",
      ],
    },
    theme: {
      toOverworld: "Overworld mode",
      toVoxel: "Voxel mode",
    },
  },
  about: {
    title: "About me",
    paragraphs: [
      "I've been building software for more than eight years, and I work across three worlds that rarely meet: industry, cybersecurity and artificial intelligence. Day to day, I build a C++ vehicle inspection software that runs in workshops and inspection centers across several countries. It's code that can't go down, and that teaches you to build carefully.",
      "I like taking a product from start to finish, from the first idea to seeing it run in production. That's where my AI work fits: RAG, agents and language models put to work on real things, like finding information in a company's documents or automating tasks nobody wants to do. And because I know how easy it is to get things wrong with these tools, I also teach people to use them wisely: on the blog I cover what's happening in cybersecurity and AI, always with sources, and in my training sessions I bring it to company teams.",
      "I'm self-taught and very curious: when something interests me, I don't stop until I understand how it works inside. Right now that's AI: I started using it back when it was still in beta, and since then not a single day has gone by without me using it and learning something new. And from video games, which have been with me forever, comes the idea behind almost everything I do: that even the most routine things can be fun and motivating, like a game. This website is a first example.",
    ],
  },
  projects: {
    title: "Projects",
    subtitle: "Things I've built",
    highlightLabel: "The best part",
    items: [
      {
        slug: "workleveling",
        name: "WorkLeveling",
        tagline: "Gamify work with RPG mechanics",
        description:
          "B2B SaaS that turns team progress into levels, XP and quests to boost motivation and make day-to-day progress visible. It comes from something I know well: putting in a ton of effort and not feeling like you're moving forward.",
        role: "Founder & sole developer",
        highlight:
          "Real pilot running with a software team, in daily use for months now.",
        tech: ["Next.js 15", "React 19", "Prisma", "Supabase", "Clerk"],
        status: "In pilot",
        links: [
          { label: "workleveling.com", href: "https://workleveling.com" },
          { label: "workleveling.app", href: "https://workleveling.app" },
        ],
      },
      {
        slug: "flypet",
        name: "Flypet",
        tagline: "This pet actually has a brain",
        description:
          "Android app with a fruit fly as a pet. What it does at any moment is decided by a simulation, on your own phone, of the 165,122 neurons in the nervous system of a real male fly. It walks, grooms, eats the fruit you give it and sleeps at night. Bring your finger close and, if it sees it coming, it flees. One button shows you why it did what it did: what it noticed and which neurons fired. You can watch its brain live, each neuron lighting up as it fires, and in the lab switch off families of neurons and run guided experiments.",
        role: "Creator",
        highlight:
          "The fly's brain is the real MaleCNS v1.0 connectome (Janelia Research Campus and collaborators, CC BY 4.0). Janelia isn't involved in this app and doesn't endorse it.",
        tech: ["Godot 4", "C++", "Android", "MaleCNS connectome"],
        status: "In closed testing",
        links: [{ label: "See Flypet", href: "/en/flypet" }],
      },
      {
        slug: "echogeo",
        name: "EchoGEO",
        tagline: "Does your brand show up in AI answers?",
        description:
          "Measures a brand's visibility inside ChatGPT, Perplexity and Gemini, and returns a score with concrete actions to get cited in AI answers.",
        role: "Founder & developer",
        highlight:
          "Proprietary deterministic scoring engine across 3+ AI engines, with citation auditing and automated on-page checks.",
        tech: ["Next.js", "SERP / AI APIs", "Scoring engine"],
        status: "In the works",
      },
      {
        slug: "antidop",
        name: "ANTIDOP",
        tagline: "Break the dopamine loop",
        description:
          "Android app that blocks, in real time, the apps and websites that steal your time, at the exact instant you try to open them: a full-screen prompt shows your character and a message you wrote to yourself, and you choose to resist or give in. It is also a pixel-art role-playing game where the character only grows with what the phone measures. With a daily challenge, an optional routine and a progress journal.",
        role: "Founder & developer",
        highlight:
          "Two-layer native blocking with custom Kotlin services (apps and browser). Radical privacy, zero telemetry and zero tracking, built to be used as little as possible: an app to help you use your phone less shouldn't hook you itself.",
        tech: ["React Native + Expo", "TypeScript", "Kotlin", "Android"],
        status: "In testing",
        links: [{ label: "See ANTIDOP", href: "/en/antidop" }],
      },
      {
        slug: "yaiwell",
        name: "Yaiwell",
        tagline: "Beauty, wellness and sport to book right now",
        description:
          "Web marketplace for beauty, aesthetics, wellness and sport, built around one question: who has a free slot near me today? You search on the map or in the list, pick a professional and book with no calls or messages. Every business is reviewed by a person before it goes live, and only people who received the service can leave a rating. Businesses get a dashboard with their calendar, team and hours, and can offer a slot that has opened up again at a discount. It hasn't launched yet.",
        role: "Partner and developer",
        highlight:
          "Geographic and text search on its own database, with no external APIs, and five languages designed for European tourism.",
        tech: ["Next.js 16", "React 19", "Prisma", "Supabase + PostGIS", "Clerk", "Stripe Connect"],
        status: "Not launched yet",
        links: [{ label: "yaiwell.app", href: "https://www.yaiwell.app" }],
      },
    ],
  },
  skills: {
    title: "Stack",
    groups: [
      {
        name: "Artificial Intelligence",
        items: [
          "LLMs: Gemini, Claude, OpenAI",
          "RAG & context caching",
          "Agents",
          "Embeddings & fine-tuning",
          "AI shipped in real products",
        ],
      },
      {
        name: "Web & Mobile",
        items: [
          "Next.js 15 · React 19",
          "React Native (Android)",
          "Node · Prisma · Supabase",
          "Stripe · Clerk",
          "Mapbox · Vercel",
        ],
      },
      {
        name: "Industrial / Systems",
        items: [
          "C++ Builder / VCL",
          "RS-232 serial protocols",
          "Vehicle inspection equipment",
          "Real hardware integration",
          "Server migration",
        ],
      },
      {
        name: "Cyber / Infra",
        items: [
          "FortiGate",
          "Microsoft Entra ID",
          "ThreatLocker",
          "VLAN / networking",
          "EU Cyber Resilience Act",
        ],
      },
      {
        name: "Languages",
        items: [
          "JavaScript · TypeScript",
          "HTML · CSS",
          "PHP · Kotlin",
          "C · C++ · C#",
          "SQL · PostgreSQL · SQLite",
        ],
      },
    ],
  },
  journey: {
    title: "Journey",
    items: [
      {
        period: "2018 - today",
        title: "Full-Stack Developer & IT/Cyber Lead",
        description:
          "Lead developer of a C++ vehicle inspection software used across several countries. Android apps in React Native, stock management web platform, server security and a full infrastructure migration. Represented the company at international events like CloudFest and MSP Global.",
      },
      {
        period: "2017 - 2018",
        title: "Developer at BOSCH",
        description:
          "Industry 4.0 rollout on the factory floor: automation, internal training and efficiency scripts. Internship closed with a personalized recommendation letter.",
      },
      {
        period: "Education",
        title: "Computer Engineering (UOC)",
        description:
          "Degree in progress at Universitat Oberta de Catalunya. Higher Degree in Multiplatform Application Development (EDUCEM, 2016 - 2018).",
      },
    ],
  },
  contact: {
    title: "Let's build something together",
    text: "If you've got a project in mind, want to collaborate, or just feel like talking about AI, get in touch.",
    cta: "Get in touch",
  },
  footer: { rights: "Built with Next.js and Three.js", rss: "RSS" },
  theme: {
    toLight: "Light",
    toDark: "Dark",
    toLightLabel: "Switch to light mode",
    toDarkLabel: "Switch to dark mode",
  },
  dossier: {
    file: "File JG",
    classification: "Classification: public",
    folio: "Page",
    of: "of",
    switchLocale: "Cambiar a español",
    subject: {
      section: "Subject sheet",
      stamp: "Declassified",
      stampSub: "Public use · 2026",
      greeting: "Hi, I'm",
      photoCaption: "Photograph 1. The subject, dithered to one bit.",
      photoAlt: "Black and white portrait of Jorge Graells, dithered to one bit",
      fields: {
        name: "Name",
        occupation: "Occupation",
        specialty: "Specialty",
        phone: "Phone",
        address: "Address",
        contact: "Authorized contact",
      },
      specialtyValue: "AI applied to industry and regulated software",
      withheld: "withheld",
      withheldLabel: "Withheld: not published",
      phoneTip: "Withheld. Personal details are not published.",
      addressTip: "Withheld. Spain is all you need to know.",
      summary: "Summary",
      footer: "Written by the subject",
    },
    report: {
      section: "Report",
      title: "Report",
      beforeCompany:
        "I'm a software engineer, and I've been doing this for more than eight years. I build the vehicle inspection software at a company",
      afterCompany: ", written in C++ and running in workshops and test stations across several countries.",
      second: "I move between three worlds that don't usually meet: industrial software, cybersecurity and the modern web.",
      companyLabel: "Company name withheld",
      companyTip: "The company name is not published.",
      capabilities: "Verified capabilities",
      capabilityItems: [
        { label: "AI.", text: "LLMs (Gemini, Claude, OpenAI), RAG and context caching, agents, embeddings and fine-tuning." },
        { label: "Web and mobile.", text: "Next.js, React Native, Node, Prisma, Supabase." },
        { label: "Industrial.", text: "C++ Builder, RS-232 serial protocols, vehicle inspection equipment." },
        { label: "Security.", text: "Over 5 years as head of IT security at an industrial company." },
      ],
      footer: "Reviewed",
    },
    proof: {
      section: "Interactive exhibit",
      title: "What each level sees",
      intro:
        "An AI assistant answers from the company's documents (RAG). The question is the same; what changes is who asks and where the permission is applied. Fictional data.",
      levelLegend: "Who is asking",
      levels: ["Public", "Internal", "Confidential"],
      modeLegend: "Permission applied by",
      modeRedact: "Redacting the answer",
      modeFilter: "Filtering the search",
      questionLabel: "Question",
      question: "Who signed off the last check of the line 2 brake tester, and what tolerance is it calibrated to?",
      answerLabel: "Assistant's answer",
      fragmentsLabel: "Fragments the model reads",
      inContext: "in the context",
      outContext: "left out, filtered",
      reserved: "Content restricted to level",
      fragments: [
        { name: "Manual MT-23, ch. 4", text: "Brake tester calibration procedure." },
        { name: "Inspection log", text: "Line 2 · October 14 · tolerance ±2%." },
        { name: "Sign-off sheet", text: "Signed: technician B., night shift." },
      ],
      answer: {
        a1: "The last check of the line 2 brake tester was on ",
        date: "October 14",
        a2: ". It was signed off by ",
        who: "technician B.",
        a3: " It's calibrated to a tolerance of ",
        tolerance: "±2%",
        a4: ", according to manual ",
        manual: "MT-23",
        a5: ", chapter 4.",
        catDate: "Date · internal level",
        catWho: "Person · confidential level",
        catTolerance: "Technical data · internal level",
        redactedLabel: "Redacted",
        leak: "In case it helps: it's the same night-shift colleague who opened the September incident.",
        leakNote:
          "Leak by paraphrase. The name is redacted, but the fragment was in the context and the model describes it in other words.",
        noAccess: "I can't find any inspection records among the documents you have access to.",
        publicOnly: "The calibration procedure is in manual MT-23, chapter 4.",
        noLeak: "No leak possible: the higher-level fragments never reached the model.",
      },
      footer: "Finding: if a fragment gets into the context, the model can tell it in other words",
    },
    annexes: {
      section: "Annexes",
      title: "Annexes: projects",
      mediaLabel: "Status and stack",
      readMore: "Read more",
      note: "Each annex is also a house in Graells' virtual world.",
      footer: "Annexes",
    },
    background: {
      section: "Background",
      title: "Background",
      margin: "Note: closed chapters are printed like a copy of a copy. What's still open reads clean.",
      training: "Training sessions",
      sessionLabel: "Session",
      trainingCta: "See the training",
      footer: "For teams with no technical background",
    },
    record: {
      section: "Articles and news",
      title: "Articles and news",
      received: "Received",
      news: "News",
      guide: "Article",
      all: "See all articles",
    },
    close: {
      title: "Closing the file",
      text: "If any of this sounds like a problem at your company, write to me and we'll talk it through in a short call.",
      social: "On social: @DevGraells",
      footer: "End of file",
    },
    pages: { home: "File", blog: "Articles", news: "News", training: "Training", newsletter: "Newsletter", contact: "Contact" },
    ledger: {
      blogSection: "Articles",
      newsSection: "News",
      entries: "entries",
      footer: "Newest first",
    },
    newspaper: { name: "The Graells Times", issue: "No.", more: "Continues in the full story" },
    article: {
      section: "Document",
      news: "News",
      guide: "Article",
      fields: {
        type: "Type",
        author: "Author",
        date: "Date",
        updated: "Updated",
        reading: "Reading time",
        subjects: "Subjects",
      },
      summary: "Summary",
      received: "Received",
      sources: "Source",
      related: "Related documents",
      back: "Back to articles",
      backNews: "Back to news",
      end: "End of document",
    },
    trainingPage: {
      section: "Corporate training",
      credentials: "Who runs it",
      program: "Programme",
      photos: "Photos from a session",
      photoLabel: "Photograph",
      statements: "What attendees said",
      footer: "The final price is agreed in a short call",
    },
    aboutPage: { section: "Full subject sheet", report: "Report", channels: "Authorized channels" },
    editorialPage: { section: "House rules", clause: "Clause", footer: "End of rules" },
    privacyPage: { section: "Data handling", clause: "Section", footer: "End of policy" },
  },
};

const dictionaries: Record<Locale, Dictionary> = { es, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
