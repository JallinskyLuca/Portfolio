import { caseStudies } from "./clientProjects";

// ============================================
// i18n Translation Map — ES/EN
// Each leaf: { es: string, en: string }
// t(key) resolves via dot-path, falls back es→literal key
// ============================================

const translations = {
  rag: {
    title: { es: "Cómo una IA responde con tus documentos", en: "How AI answers using your documents" },
    intro: { es: "Explorá un flujo RAG, desde una pregunta hasta una respuesta apoyada en fuentes.", en: "Explore a RAG flow, from a question to an answer grounded in sources." },
    simulation: { es: "Simulación con documentos de ejemplo", en: "Simulation with sample documents" },
    choose: { es: "Elegí una pregunta de ejemplo", en: "Choose a sample question" },
    start: { es: "Ver recorrido", en: "See the flow" },
    restart: { es: "Reiniciar", en: "Restart" },
    stageNavigation: { es: "Etapas del recorrido RAG", en: "RAG flow stages" },
    stageDetail: { es: "Detalle de la etapa RAG", en: "RAG stage details" },
    stages: {
      question: { es: "Pregunta", en: "Question" },
      retrieval: { es: "Recuperación", en: "Retrieval" },
      context: { es: "Contexto", en: "Context" },
      model: { es: "Modelo", en: "Model" },
      answer: { es: "Respuesta", en: "Answer" },
    },
    explanations: {
      question: { es: "La consulta define qué información hay que buscar.", en: "The question determines what information to look for." },
      retrieval: { es: "El sistema recupera los fragmentos relevantes de una base de documentos.", en: "The system retrieves relevant excerpts from a document collection." },
      context: { es: "Los fragmentos seleccionados aportan la información para responder.", en: "Selected excerpts provide information for answering." },
      model: { es: "La pregunta y el contexto se combinan con instrucciones para el modelo.", en: "The question and context are combined with instructions for the model." },
      answer: { es: "La respuesta indica sus fuentes. Si falta información, lo explicita.", en: "The answer identifies its sources. When information is missing, it says so." },
    },
    ready: { es: "Elegí una pregunta y seguí cómo se construye la respuesta.", en: "Choose a question and follow how the answer is built." },
    progress: { es: "Etapa {current} de {total}", en: "Stage {current} of {total}" },
    relevant: { es: "Fragmento seleccionado", en: "Selected excerpt" },
    unused: { es: "Sin datos relevantes para esta consulta", en: "No relevant data for this question" },
    noContext: { es: "No hay fragmentos con la información necesaria para responder esta pregunta.", en: "No excerpts contain the information needed to answer this question." },
    modelInstruction: { es: "Instrucción", en: "Instruction" },
    instruction: { es: "Respondé usando el contexto disponible e indicá la fuente. Si el contexto no alcanza, explicá qué información falta.", en: "Answer using the available context and identify the source. If the context is insufficient, explain what information is missing." },
    modelContext: { es: "Contexto recuperado", en: "Retrieved context" },
    sources: { es: "Abrí la fuente para verificar", en: "Open the source to verify" },
    previous: { es: "Anterior", en: "Previous" },
    next: { es: "Siguiente", en: "Next" },
    pause: { es: "Pausar", en: "Pause" },
    play: { es: "Continuar", en: "Continue" },
    controlHint: { es: "Podés pausar o abrir cualquier etapa.", en: "Pause or open any stage." },
    manual: { es: "Avanzá con los controles, a tu ritmo.", en: "Use the controls to advance at your own pace." },
  },
  v11: {
    menu: { es: "Abrir o cerrar navegación", en: "Open or close navigation" },
    hero: {
      title: { es: "Desarrollo webs, sistemas y automatizaciones para negocios.", en: "I build websites, business systems, and automations." },
      projects: { es: "Ver proyectos", en: "View projects" },
    },
    projects: {
      intro: { es: "Explorá qué construí, qué problema resolví y cómo se usa cada solución.", en: "Explore what I built, the problem it addresses, and how each solution works." },
      filterLabel: { es: "Filtrar proyectos", en: "Filter projects" },
      filters: {
        all: { es: "Todos", en: "All" },
        sites: { es: "Webs comerciales", en: "Business websites" },
        systems: { es: "Sistemas de gestión", en: "Management systems" },
        apps: { es: "Aplicaciones", en: "Applications" },
      },
      allCount: { es: "{total} proyectos para explorar", en: "{total} projects to explore" },
      featuredCount: { es: "{shown} proyectos destacados de {total}", en: "{shown} featured projects out of {total}" },
      showAll: { es: "Ver todos los proyectos", en: "View all projects" },
      showFeatured: { es: "Mostrar destacados", en: "Show featured projects" },
    },
    tech: {
      title: { es: "Qué puedo construir", en: "What I can build" },
      intro: { es: "Capacidades técnicas conectadas con problemas y proyectos concretos.", en: "Technical skills connected to specific problems and projects." },
      example: { es: "Explorar", en: "Explore" },
      interfaces: {
        title: { es: "Interfaces para tus clientes", en: "Interfaces for your customers" },
        description: { es: "Webs adaptadas a celular, catálogos y recorridos de consulta que ayudan a encontrar productos y servicios.", en: "Mobile-friendly websites, catalogs, and inquiry flows that help people find products and services." },
      },
      backend: {
        title: { es: "APIs y lógica del negocio", en: "APIs and business logic" },
        description: { es: "Acceso con permisos, administración de productos e integración de pagos para conectar la interfaz con la operación.", en: "Role-based access, product administration, and payment integrations that connect the interface with operations." },
      },
      data: {
        title: { es: "Datos para ordenar la gestión", en: "Data for business management" },
        description: { es: "Modelos de datos y paneles para reunir turnos, clientes, stock o cobros y consultar el estado del negocio.", en: "Data models and dashboards for appointments, customers, inventory, and payments." },
      },
      integrations: {
        title: { es: "Integraciones y automatización", en: "Integrations and automation" },
        description: { es: "Conecto servicios y diseño flujos para reducir pasos manuales. También integro modelos de IA y recuperación de información.", en: "I connect services and design workflows to reduce manual steps, including AI models and information retrieval." },
      },
    },
    process: {
      nav: { es: "Cómo trabajo", en: "How I work" },
      title: { es: "Cómo trabajo con vos", en: "How I work with you" },
      intro: { es: "Desde la primera conversación hasta una solución que puedas usar en tu negocio.", en: "From the first conversation to a solution you can use in your business." },
      discovery: {
        title: { es: "Entendemos el problema", en: "Understand the problem" },
        description: { es: "Conversamos sobre tu negocio, quién va a usar la solución y qué tarea necesitás mejorar. Definimos el objetivo del proyecto.", en: "We discuss your business, who will use the solution, and which task needs improving. We define the project's goal." },
      },
      scope: {
        title: { es: "Definimos la primera versión", en: "Define the first version" },
        description: { es: "Acordamos funciones, prioridades y entregables. Dejamos claro qué incluye la propuesta y cómo se revisarán los cambios.", en: "We agree on features, priorities, and deliverables. The proposal defines its scope and how changes will be reviewed." },
      },
      progress: {
        title: { es: "Probamos los avances", en: "Try working versions" },
        description: { es: "Te muestro el recorrido funcionando para que puedas probarlo. Incorporamos tus devoluciones y verificamos las tareas principales.", en: "I show you working flows to try. We incorporate your feedback and verify the main tasks." },
      },
      delivery: {
        title: { es: "Preparamos la entrega", en: "Prepare the handover" },
        description: { es: "Revisamos la versión final, coordinamos la publicación y te explico cómo usarla. El acompañamiento posterior se acuerda según el proyecto.", en: "We review the final version, coordinate publication, and walk through how to use it. Follow-up support is agreed for each project." },
      },
      action: { es: "Contame qué necesitás resolver", en: "Tell me what you need to solve" },
    },
  },
  // ─── Navbar ───────────────────────────────────────────
  navbar: {
    home: { es: "Inicio", en: "Home" },
    tech: { es: "Tecnologías", en: "Technologies" },
    projects: { es: "Proyectos", en: "Projects" },
    ai: { es: "IA", en: "AI" },
    timeline: { es: "Trayectoria", en: "Timeline" },
    contact: { es: "Contacto", en: "Contact" },
    toggleLabelEs: { es: "Cambiar idioma a inglés" },
    toggleLabelEn: { en: "Switch language to Spanish" },
  },

  // ─── Hero ─────────────────────────────────────────────
  hero: {
    badge: {
      es: "Disponible para proyectos y/o Trabajos",
      en: "Available for projects & work",
    },
    tagline: {
      es: "Full Stack · React · Node.js · Next.js · TypeScript",
      en: "Full Stack · React · Node.js · Next.js · TypeScript",
    },
    bio: {
      es: "Desarrollo sitios web para negocios que necesitan mostrar lo que hacen y recibir consultas. Soy estudiante de Ingeniería en Sistemas en UTN Buenos Aires.",
      en: "I build websites that help businesses show what they do and make it easy for customers to get in touch. I am a Systems Engineering student at UTN Buenos Aires.",
    },
    roles: {
      fullStack: { es: "Full Stack Developer", en: "Full Stack Developer" },
      ai: { es: "AI Engineer", en: "AI Engineer" },
      prompt: { es: "Prompt Engineer", en: "Prompt Engineer" },
      backend: { es: "Backend Engineer", en: "Backend Engineer" },
      frontend: { es: "Frontend Developer", en: "Frontend Developer" },
      student: { es: "Systems Engineering Student", en: "Systems Engineering Student" },
    },
    contact: { es: "Hablemos por WhatsApp", en: "Chat on WhatsApp" },
    downloadCV: { es: "Descargar CV", en: "Download CV" },
  },

  aiProfile: {
    workbench: { es: "IA en mi flujo de trabajo", en: "AI in my workflow" },
    example: { es: "Ejemplos ilustrativos de uso", en: "Illustrative use cases" },
    contextLabel: { es: "El contexto", en: "Context" },
    instructionLabel: { es: "Cómo planteo la tarea", en: "How I frame the task" },
    validationLabel: { es: "Cómo valido el resultado", en: "How I validate the result" },
    integrationTitle: { es: "De los datos a la aplicación", en: "From data to application" },
    integrationIntro: { es: "Herramientas para conectar información, modelos y procesos del negocio.", en: "Tools for connecting information, models, and business processes." },
    title: { es: "IA aplicada al desarrollo", en: "AI in software development" },
    intro: {
      es: "Uso IA para acelerar el desarrollo de software. Reviso las sugerencias y valido los cambios con pruebas antes de integrarlos.",
      en: "I use AI to speed up software development. I review its suggestions and test changes before integrating them.",
    },
    workflowTitle: { es: "Cómo uso IA en el día a día", en: "How I use AI in my daily work" },
    workflow: {
      tests: { es: "Generar pruebas y detectar casos límite.", en: "Generate tests and identify edge cases." },
      review: { es: "Revisar código y detectar posibles regresiones.", en: "Review code and spot potential regressions." },
      documentation: { es: "Documentar APIs, flujos y decisiones técnicas.", en: "Document APIs, workflows, and technical decisions." },
      migration: { es: "Migrar código legado por etapas.", en: "Migrate legacy code in stages." },
      explanation: { es: "Explicar código y seguir el flujo de los datos.", en: "Explain code and trace how data moves through it." },
      prototyping: { es: "Prototipar rápido para probar una idea.", en: "Prototype quickly to test an idea." },
      debugging: { es: "Depurar errores a partir de logs y mensajes de error.", en: "Debug issues using logs and error messages." },
    },
    focus: {
      es: "Diseño prompts con instrucciones, contexto y ejemplos. Evalúo las respuestas con casos de prueba e integro modelos en aplicaciones y automatizaciones.",
      en: "I write prompts with instructions, context, and examples. I evaluate responses against test cases and integrate models into applications and automations.",
    },
    vectorDatabases: { es: "Bases vectoriales", en: "Vector databases" },
    modelApis: { es: "APIs de modelos", en: "Model APIs" },
    tools: {
      langchain: { es: "Conectar modelos, datos y herramientas.", en: "Connect models, data, and tools." },
      n8n: { es: "Automatizar tareas entre aplicaciones.", en: "Automate tasks across applications." },
      vectors: { es: "Buscar información por similitud semántica.", en: "Retrieve information by semantic similarity." },
      models: { es: "Integrar capacidades de IA en aplicaciones.", en: "Bring AI capabilities into applications." },
      rag: { es: "Recuperar información de documentos para dar contexto a las respuestas.", en: "Retrieve information from documents to give answers relevant context." },
    },
  },

  // ─── TechStack ────────────────────────────────────────
  techStack: {
    title: { es: "Capacidades Técnicas", en: "Technical Capabilities" },
    subtitle: { es: "Herramientas que uso y sigo aprendiendo", en: "Tools I use and continue learning" },
    sectionLabel: { es: "¿Qué aporto a tu equipo?", en: "What I bring to your team" },
    capabilities: {
      backend: { es: "Arquitectura Backend", en: "Backend Architecture" },
      backendDesc: {
        es: "Diseño APIs REST modulares y escalables con Node.js y Express. Tomo decisiones de arquitectura pensando en mantenibilidad, seguridad y crecimiento del sistema.",
        en: "I design modular, scalable REST APIs with Node.js and Express. I make architecture decisions with maintainability, security, and system growth in mind.",
      },
      fullstack: { es: "Desarrollo Full Stack", en: "Full Stack Development" },
      fullstackDesc: {
        es: "Construyo productos completos de extremo a extremo: desde la base de datos hasta la interfaz. Con Next.js y React integro backend y frontend con cohesión y criterio de producto.",
        en: "I build complete end-to-end products—from database to interface. With Next.js and React, I integrate backend and frontend with cohesion and product judgment.",
      },
      quality: { es: "Calidad y Ownership", en: "Quality & Ownership" },
      qualityDesc: {
        es: "Escribo código mantenible, documentado y bien estructurado. Trabajo con autonomía, me hago cargo de lo que construyo y priorizo la claridad por encima de la complejidad innecesaria.",
        en: "I write maintainable, documented, well-structured code. I work autonomously, own what I build, and prioritize clarity over unnecessary complexity.",
      },
      automation: { es: "Integración y Automatización", en: "Integration & Automation" },
      automationDesc: {
        es: "Integro APIs de terceros, servicios cloud y herramientas de automatización. Reduzco fricción operativa y conecto sistemas para que el producto funcione mejor.",
        en: "I integrate third-party APIs, cloud services, and automation tools. I reduce operational friction and connect systems so the product works better.",
      },
    },
  },

  // ─── Projects ─────────────────────────────────────────
  projects: {
    caseStudies,
    project: { es: "Proyecto web", en: "Web project" },
    title: { es: "Proyectos seleccionados", en: "Selected projects" },
    subtitle: {
      es: "Trabajo para clientes y proyectos personales",
      en: "Client work and personal projects",
    },
    client: { es: "Trabajo para un cliente", en: "Client work" },
    personal: { es: "Proyecto personal", en: "Personal project" },
    franciSummary: {
      es: "Catálogo digital de puertas de chapa con filtros, comparador de modelos y consultas por WhatsApp.",
      en: "A steel door catalog with product filters, side-by-side comparisons, and WhatsApp inquiries.",
    },
    portfolioSummary: { es: "Mi sitio bilingüe, con temas claro y oscuro y una terminal interactiva para explorar el contenido.", en: "My bilingual website, with light and dark themes and an interactive terminal for exploring the content." },
    englishVillageSummary: {
      es: "Sistema de gestión para un instituto de inglés: alumnos, clases, asistencia y cuotas en un mismo panel.",
      en: "A management system for an English school: students, classes, attendance, and tuition in one dashboard.",
    },
    openEnglishVillageDemo: { es: "Probar la demo", en: "Try the demo" },
    demoPending: { es: "Demo todavía sin publicar. Las capturas muestran datos de ejemplo.", en: "The demo is not online yet. The screenshots show sample data." },
    stories: {
      caseStudies,
      englishVillage: {
        problem: {
          es: "El instituto necesitaba un lugar para consultar quién debía una cuota, qué grupos tenían clase y cómo venía cada alumno.",
          en: "The school needed one place to check outstanding tuition, scheduled classes, and each student's progress.",
        },
        solution: {
          es: "Armé un panel para gestionar alumnos y familias, registrar pagos y asistencia, y emitir recibos y boletines. El portal del alumno muestra solo sus propios datos y recursos autorizados.",
          en: "I built a dashboard for managing students and families, recording payments and attendance, and generating receipts and reports. The student portal only shows the student's own records and authorized resources.",
        },
        decision: {
          es: "Separé la demo del sistema real: cualquiera puede explorar un instituto ficticio sin crear una cuenta. Los cambios se guardan en su navegador y no llegan a la base de datos del instituto.",
          en: "I separated the demo from the live system: anyone can explore a sample school without an account. Changes stay in their browser and never reach the school's database.",
        },
      },
      franci: {
        problem: {
          es: "Franci Metalúrgica, una fábrica de puertas de chapa en Lomas del Mirador, no tenía un catálogo digital propio. Para conocer los modelos, comparar medidas o entender qué puerta les convenía, los compradores dependían de fotos sueltas y consultas por separado.",
          en: "Franci Metalúrgica, a steel door manufacturer in Lomas del Mirador, had no digital catalog of its own. Buyers relied on scattered photos and separate inquiries to see available models, compare dimensions, or figure out which door suited them.",
        },
        solution: {
          es: "Construí un catálogo que funciona en celular y escritorio, con filtros por línea, color, diseño y herrajes, y un comparador para contrastar modelos lado a lado. Sumé una guía de compra y el asistente «Ayudame a elegir» para orientar al comprador. Desde cada ficha se puede abrir WhatsApp con el modelo ya incluido en la consulta.",
          en: "I built a catalog for mobile and desktop with filters for product line, color, design, and hardware, plus a side-by-side comparison tool. A buying guide and a step-by-step selector help buyers narrow down their options. Each product page opens a WhatsApp inquiry with the selected model already included.",
        },
        outcome: {
          es: "Franci pasó a tener una vidriera digital propia. Sus clientes pueden explorar opciones, llegar a una decisión más informada y consultar precio y disponibilidad con el equipo de ventas desde el mismo recorrido.",
          en: "Franci gained a digital showroom of its own. Customers can explore options, make a more informed choice, and ask the sales team about price and availability from the same site.",
        },
      },
      portfolio: {
        problem: { es: "Quería que una persona pudiera conocer mi trabajo y contactarme sin tener que recorrer mi CV y varios enlaces por separado.", en: "I wanted people to see my work and get in touch without browsing through my résumé and several separate links." },
        solution: { es: "Armé un sitio bilingüe que reúne proyectos, contacto y CV. Sumé una terminal navegable como otra forma de explorar el mismo contenido.", en: "I built a bilingual site that brings projects, contact details, and my résumé together. I added an interactive terminal as another way to explore the same content." },
      },
    },
    openTerminal: { es: "Probar la terminal", en: "Try the terminal" },
    filters: {
      all: { es: "Todos", en: "All" },
      fullstack: { es: "Full Stack", en: "Full Stack" },
      frontend: { es: "Frontend", en: "Frontend" },
      backend: { es: "Backend", en: "Backend" },
    },
    details: { es: "Ver Detalles", en: "View Details" },
    visit: { es: "Visitar", en: "Visit" },
    empty: { es: "No se encontraron proyectos en esta categoría", en: "No projects found in this category" },
  },

  // ─── ProjectModal ─────────────────────────────────────
  projectModal: {
    badge: { es: "Caso de Estudio", en: "Case Study" },
    decision: { es: "Una decisión técnica", en: "A technical decision" },
    context: { es: "El contexto", en: "Context" },
    problem: { es: "El Desafío / Problema", en: "The Challenge / Problem" },
    solution: { es: "La Solución Desarrollada", en: "The Solution" },
    technical: { es: "Implementación y seguridad", en: "Implementation and security" },
    outcome: { es: "El resultado", en: "The Outcome" },
    learning: { es: "Aprendizajes Clave", en: "Key Learnings" },
    techStack: { es: "Stack Tecnológico", en: "Tech Stack" },
    visitSite: { es: "Visitar Sitio", en: "Visit Site" },
    linkSoon: { es: "Enlace Próximamente", en: "Link Coming Soon" },
    viewCode: { es: "Ver Código", en: "View Code" },
    close: { es: "Cerrar modal", en: "Close modal" },
    gallery: { es: "Galería", en: "Gallery" },
    galleryImage: { es: "Imagen de galería", en: "Gallery image" },
    closeLightbox: { es: "Cerrar vista previa", en: "Close preview" },
    mediaAlt: { es: "Captura de pantalla", en: "Screenshot" },
    previous: { es: "Anterior", en: "Previous" },
    next: { es: "Siguiente", en: "Next" },
    fallbackProblem: { es: "Detalle del problema no especificado.", en: "Problem details not specified." },
    fallbackSolution: { es: "Detalle de la solución no especificado.", en: "Solution details not specified." },
    fallbackLearning: { es: "Detalle de los aprendizajes no especificado.", en: "Learning details not specified." },
  },

  // ─── GitHubStats ──────────────────────────────────────
  githubStats: {
    title: { es: "Open Source", en: "Open Source" },
    subtitle: {
      es: "Proyectos públicos en GitHub con código limpio y buenas prácticas",
      en: "Public GitHub projects with clean code and best practices",
    },
    rateLimit: { es: "Límite de GitHub alcanzado.", en: "GitHub rate limit reached." },
    genericError: { es: "No se pudieron cargar los repositorios.", en: "Could not load repositories." },
    visitProfile: { es: "Visitar perfil en GitHub →", en: "Visit GitHub profile →" },
  },

  // ─── Timeline ─────────────────────────────────────────
  timeline: {
    title: { es: "Trayectoria", en: "Timeline" },
    subtitle: {
      es: "Formación académica y experiencia profesional en desarrollo de software",
      en: "Academic background and professional experience in software development",
    },
  },

  // ─── Contact ──────────────────────────────────────────
  contact: {
    newIntro: { es: "¿Tenés una idea para tu negocio o una oportunidad para trabajar juntos? Contame en qué estás pensando.", en: "Have a business idea or an opportunity to work together? Tell me what you have in mind." },
    projectRoute: { es: "Para tu negocio", en: "For your business" },
    newProjectTitle: { es: "Démosle forma a tu próximo proyecto.", en: "Let’s shape your next project." },
    newProjectText: { es: "Una web, un sistema para ordenar la gestión o una automatización. Empecemos por lo que necesitás resolver.", en: "A website, a management system, or an automation. Let’s start with the problem you need to solve." },
    beforeMessage: { es: "Podés contarme qué hacés, qué necesitás mejorar y si tenés alguna fecha en mente.", en: "Tell me what you do, what you want to improve, and any timing you have in mind." },
    teamRoute: { es: "Para tu equipo", en: "For your team" },
    newTeamTitle: { es: "¿Buscás incorporar un perfil que construya con vos?", en: "Looking to bring someone on board to build with you?" },
    newTeamText: { es: "Conversemos sobre desarrollo full stack, integración de IA y el desafío que tiene tu equipo.", en: "Let’s talk about full stack development, AI integration, and your team’s next challenge." },
    linkedinAction: { es: "Conectemos en LinkedIn", en: "Connect on LinkedIn" },
    emailAlternative: { es: "Si preferís escribir por correo", en: "Prefer to send an email?" },
    copyEmail: { es: "Copiar email", en: "Copy email" },
    copied: { es: "Email copiado", en: "Email copied" },
    copyError: { es: "Podés seleccionar y copiar la dirección.", en: "You can select and copy the address." },
    socialLabel: { es: "Encontrame también en", en: "Find me on" },
    projectTitle: { es: "Contame qué necesitás", en: "Tell me what you need" },
    projectText: { es: "Escribime por WhatsApp y contame sobre tu negocio y lo que querés lograr con tu web.", en: "Message me on WhatsApp with a little about your business and what you want your website to do." },
    title: { es: "Hablemos", en: "Let's Talk" },
    subtitle: {
      es: "Si buscás un perfil técnico sólido, con criterio y capacidad de ejecución, estoy disponible",
      en: "If you're looking for a solid technical profile with judgment and execution ability, I'm available",
    },
    infoTitle: { es: "Información de Contacto", en: "Contact Information" },
    formTitle: { es: "Enviame un Mensaje", en: "Send me a Message" },
    labels: {
      name: { es: "Nombre", en: "Name" },
      email: { es: "Correo Electrónico", en: "Email" },
      message: { es: "Mensaje", en: "Message" },
      emailInfo: { es: "Email", en: "Email" },
      phone: { es: "Teléfono", en: "Phone" },
      location: { es: "Ubicación", en: "Location" },
    },
    placeholders: {
      name: { es: "Tu nombre", en: "Your name" },
      email: { es: "tu@email.com", en: "you@email.com" },
      message: { es: "Contame sobre tu proyecto...", en: "Tell me about your project..." },
    },
    submit: { es: "Enviar Mensaje", en: "Send Message" },
    sending: { es: "Enviando...", en: "Sending..." },
    success: { es: "Mensaje enviado correctamente", en: "Message sent successfully" },
    error: { es: "Error al enviar el mensaje", en: "Error sending the message" },
    connectionError: { es: "Error de conexión. Intentalo de nuevo.", en: "Connection error. Please try again." },
    validation: {
      name: { es: "El nombre debe tener al menos 2 caracteres", en: "Name must be at least 2 characters" },
      email: { es: "Correo electrónico inválido", en: "Invalid email address" },
      message: { es: "El mensaje debe tener al menos 10 caracteres", en: "Message must be at least 10 characters" },
    },
    ctaTitle: {
      es: "¿Buscás incorporar a alguien que pueda elevar la calidad técnica de tu proyecto?",
      en: "Looking to bring someone on board who can elevate your project's technical quality?",
    },
    ctaText: {
      es: "Estoy disponible para roles de ingeniería full stack en equipos que valoren la autonomía, el criterio técnico y la ejecución con foco en el producto. Hablemos sobre cómo puedo aportar.",
      en: "I'm available for full stack engineering roles in teams that value autonomy, technical judgment, and product-focused execution. Let's talk about how I can contribute.",
    },
  },

  // ─── Footer ───────────────────────────────────────────
  footer: {
    source: { es: "Source", en: "Source" },
  },

  // ─── Terminal ─────────────────────────────────────────
  terminal: {
    helpTitle: { es: "Comandos disponibles:", en: "Available commands:" },
    help: { es: " — Mostrar esta ayuda", en: " — Show this help" },
    whoami: { es: " — Información personal", en: " — Personal info" },
    about: { es: " — Sobre mí", en: " — About me" },
    skills: { es: " — Tecnologías", en: " — Technologies" },
    projects: { es: " — Listar proyectos", en: " — List projects" },
    project: { es: " — Detalle de proyecto", en: " — Project details" },
    timeline: { es: " — Trayectoria", en: " — Timeline" },
    contact: { es: " — Información de contacto", en: " — Contact info" },
    social: { es: " — Redes sociales", en: " — Social networks" },
    date: { es: " — Fecha y hora actual", en: " — Current date and time" },
    uptime: { es: " — Estado de la sesión", en: " — Session status" },
    neofetch: { es: " — Información del sistema", en: " — System info" },
    banner: { es: " — Mostrar banner inicial", en: " — Show initial banner" },
    clear: { es: " — Limpiar la terminal", en: " — Clear terminal" },
    exit: { es: " — Cerrar sesión", en: " — Exit session" },
    cdHome: { es: " — Volver al inicio", en: " — Return to home" },
    sudo: { es: " — (?)", en: " — (?)" },
    tip: { es: "Usá ↑/↓ para navegar el historial de comandos", en: "Use ↑/↓ to navigate command history" },
    closing: { es: "Cerrando sesión... redirigiendo...", en: "Logging out... redirecting..." },
    returning: { es: "Volviendo al inicio...", en: "Returning home..." },
    notFound: { es: "No such file or directory", en: "No such file or directory" },
    usageProject: { es: "Uso: project [id]. Ej: project franci-metalurgica", en: "Usage: project [id]. E.g.: project franci-metalurgica" },
    projectNotFound: { es: " no encontrado. Usá 'projects' para ver la lista.", en: " not found. Use 'projects' to see the list." },
    category: { es: "Categoría", en: "Category" },
    skillsLabel: { es: "Tecnologías", en: "Technologies" },
    projectsLabel: { es: "Proyectos", en: "Projects" },
    challenge: { es: "Desafío", en: "Challenge" },
    solution: { es: "Solución", en: "Solution" },
    categoryEducation: { es: "educación", en: "education" },
    categoryExperience: { es: "experiencia", en: "experience" },
    sessionActive: { es: "Sesión activa ✅ — Todos los sistemas operativos", en: "Session active ✅ — All systems operational" },
    memory: { es: "proyectos activos", en: "active projects" },
    usageCat: { es: "Uso: cat <file>. Ej: cat about, cat projects/franci-metalurgica", en: "Usage: cat <file>. E.g.: cat about, cat projects/franci-metalurgica" },
    sudoNotFound: { es: "sudo: command not found", en: "sudo: command not found" },
  },

  // ─── Not Found (404) ──────────────────────────────────
  notFound: {
    title: { es: "Error 404: Ruta no encontrada", en: "Error 404: Route not found" },
    description: { es: "El recurso solicitado no existe en este servidor", en: "The requested resource does not exist on this server" },
    action: { es: "Ejecutar comando: cd /home", en: "Run command: cd /home" },
  },

  // ─── Common ───────────────────────────────────────────
  common: {
    loading: { es: "Cargando...", en: "Loading..." },
    error: { es: "Error", en: "Error" },
    close: { es: "Cerrar", en: "Close" },
  },
};

export default translations;
