export const ragDocuments = [
  {
    id: "brief",
    title: { es: "Guía de proyectos", en: "Project guide" },
    section: { es: "Consulta inicial", en: "Initial inquiry" },
    excerpt: {
      es: "Para preparar una primera propuesta, necesitamos conocer el negocio, el problema a resolver, las funciones principales y si existe una fecha objetivo.",
      en: "To prepare an initial proposal, we need to understand the business, the problem to solve, the main features, and any target date.",
    },
  },
  {
    id: "integrations",
    title: { es: "Catálogo de servicios", en: "Service catalog" },
    section: { es: "Integraciones", en: "Integrations" },
    excerpt: {
      es: "Podemos conectar un sitio o sistema con APIs externas, servicios de pago y canales de contacto. El alcance depende de la documentación y de los accesos del proveedor.",
      en: "We can connect a website or system to external APIs, payment services, and contact channels. Scope depends on the provider’s documentation and access.",
    },
  },
  {
    id: "delivery",
    title: { es: "Guía de proyectos", en: "Project guide" },
    section: { es: "Entrega", en: "Handover" },
    excerpt: {
      es: "La entrega incluye una revisión del recorrido principal y una explicación de uso. El acompañamiento posterior se acuerda según cada proyecto.",
      en: "Handover includes a review of the main flow and a walkthrough. Follow-up support is agreed for each project.",
    },
  },
];

export const ragQuestions = [
  {
    id: "quote",
    question: { es: "¿Qué tengo que enviar para pedir una propuesta?", en: "What should I send to request a proposal?" },
    sources: ["brief"],
    answer: {
      es: "Contame sobre tu negocio, qué problema querés resolver y qué funciones necesitás. Si tenés una fecha objetivo, incluila también.",
      en: "Tell me about your business, the problem you want to solve, and the features you need. Include a target date if you have one.",
    },
  },
  {
    id: "payments",
    question: { es: "¿Se puede conectar mi web con un servicio de pagos?", en: "Can my website connect to a payment service?" },
    sources: ["integrations"],
    answer: {
      es: "Sí. La propuesta contempla conectar sitios y sistemas con servicios de pago. Para definir el alcance hay que revisar la documentación y los accesos del proveedor.",
      en: "Yes. Websites and systems can connect to payment services. Defining scope requires reviewing the provider’s documentation and access.",
    },
  },
  {
    id: "unsupported",
    question: { es: "¿Cuál es el precio exacto de mi proyecto?", en: "What is the exact price of my project?" },
    sources: [],
    answer: {
      es: "Los documentos disponibles no incluyen una tarifa para tu proyecto. Necesito conocer el alcance para poder responder.",
      en: "The available documents do not include a price for your project. I need to understand the scope before answering.",
    },
  },
];
