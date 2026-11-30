export const es = {
  nav: {
    home: "Inicio",
    projects: "Proyectos",
    about: "Sobre mí",
    contact: "Contacto",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    toggleTheme: "Cambiar tema",
    switchLang: "Switch to English",
  },
  home: {
    metaTitle: "Inicio",
    metaDescription:
      "Isma (@builtbyisma) — Estudiante de Ingeniería Informática y Full-Stack Builder. Productos web, sistemas distribuidos y herramientas open-source.",
    kicker: "SOFTWARE ENGINEER · BUILDER",
    heroPrefix: "HOLA, SOY",
    heroName: "ISMA.",
    statusTitle: "OPEN TO OPPORTUNITIES",
    statusSub: "REMOTE · RELOCATION (CET)",
    ticker: "FULL-STACK  /  LINUX & OSS  /  DISTRIBUTED SYSTEMS",
    subtitleLine:
      "Estudiante de Ingeniería Informática (Universidad de Alicante) · Full-Stack Builder · Alicante, España (CET)",
    heroSummary:
      "Convierto ideas en productos reales y mantenibles: desde plataformas web full-stack hasta sistemas distribuidos y tooling open-source.",
    ctaProjects: "Ver proyectos",
    ctaContact: "Hablemos",
    featuredKicker: "TRABAJO DESTACADO",
    featuredTitle: "Featured Work",
    viewAllProjects: "Todos los proyectos",
    focusKicker: "CORE FOCUS",
    focusTitle: "En qué me centro",
    stackKicker: "TECH STACK",
    stackTitle: "Herramientas y tecnologías",
    engineeringKicker: "INGENIERÍA",
    engineeringTitle: "Otros proyectos seleccionados",
    fossKicker: "LINUX · OPEN SOURCE · DIGITAL OWNERSHIP",
    fossTitle: "Software libre, Linux y soberanía digital.",
    fossBody:
      "Uso Linux a diario, disfruto afinando mi entorno y mantengo mis propios servicios self-hosted. Defiendo el software libre (FOSS), la preservación digital y las herramientas que devuelven el control real a las personas.",
    contactCtaTitle: "¿Construimos algo juntos?",
    contactCtaBody:
      "Abierto a oportunidades internacionales (remoto o reubicación), prácticas y colaboraciones open-source interesantes.",
    contactCtaButton: "Ir a contacto",
  },
  projects: {
    metaTitle: "Proyectos",
    metaDescription:
      "Portfolio de proyectos de Isma: RaceShelf, Use This Sheet, Markdown to PDF, sistemas distribuidos y aplicaciones full-stack.",
    kicker: "PORTFOLIO // 01",
    title: "Proyectos",
    subtitle:
      "Productos en producción, proyectos de ingeniería de sistemas distribuidos y herramientas open-source.",
    filterAll: "Todos",
    viewDetails: "Ver ficha",
    liveDemo: "Abrir proyecto",
    sourceCode: "Código fuente",
    backToProjects: "Volver a proyectos",
    roleLabel: "Rol",
    dateLabel: "Año",
    stackLabel: "Stack",
    statusLabel: "Estado",
    exploreGithub: "Explorar todos los repositorios en GitHub",
  },
  about: {
    metaTitle: "Sobre mí y CV",
    metaDescription:
      "Trayectoria, formación en Ingeniería Informática (UA), proyectos destacados y stack técnico de Isma.",
    kicker: "PERFIL // 02",
    title: "Sobre mí",
    subtitle:
      "Me apasiona entender los sistemas por dentro y llevar un producto de la idea inicial hasta producción.",
    bioParagraphs: [
      "Soy estudiante de Ingeniería Informática en la Universidad de Alicante y desarrollador Full-Stack. Disfruto convirtiendo ideas en software real, rápido y bien estructurado.",
      "Me importan la arquitectura limpia, la experiencia de usuario y dominar todo el ciclo de vida: desde diseñar y programar RaceShelf hasta desplegar servicios self-hosted en Linux o automatizar pipelines con CI/CD.",
    ],
    downloadCv: "Descargar CV (PDF)",
    experienceTitle: "Experiencia y Proyectos Clave",
    educationTitle: "Formación",
    skillsTitle: "Tech Stack",
  },
  contact: {
    metaTitle: "Contacto",
    metaDescription:
      "Contacta con Isma (@builtbyisma) para oportunidades, proyectos o colaboraciones.",
    kicker: "CONTACTO // 03",
    title: "Hablemos.",
    subtitle:
      "Abierto a roles internacionales (remoto o reubicación), prácticas y proyectos open-source. Escríbeme directamente.",
    formName: "Nombre",
    formNamePlaceholder: "Tu nombre",
    formEmail: "Email",
    formEmailPlaceholder: "tu@email.com",
    formMessage: "Mensaje",
    formMessagePlaceholder: "Cuéntame sobre el proyecto, oportunidad o idea...",
    formSubmit: "Enviar mensaje",
    formSending: "Enviando...",
    formSuccess:
      "¡Mensaje enviado! Gracias por escribir, te responderé pronto.",
    formError:
      "No se pudo enviar el mensaje. Escríbeme directamente por email.",
    formNotConfigured:
      "El endpoint del formulario aún no está configurado en .env. Usa el botón de correo directo.",
    directTitle: "Email directo",
    copyEmail: "Copiar email",
    copiedEmail: "¡Copiado!",
    socialTitle: "Enlaces",
  },
  footer: {
    rights: "Built by Isma.",
    builtWith: "Astro · TypeScript · Tailwind CSS",
  },
  notFound: {
    title: "Página no encontrada.",
    description: "Esta ruta no existe o se ha movido de sitio.",
    backHome: "Volver al inicio",
  },
};

export type Dictionary = typeof es;
