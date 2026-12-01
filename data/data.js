import { clientProjects } from "./clientProjects";

// ============================================
// PORTFOLIO DATA — Luca Jallinsky
// ============================================

export const personalInfo = {
  name: "Luca Jallinsky",
  role: "Full Stack Developer",
  tagline: "Full Stack · React · Node.js · Next.js · TypeScript",
  bio: "Estudiante de Ingeniería en Sistemas en UTN Buenos Aires. Diseño y desarrollo productos digitales completos: desde APIs robustas hasta interfaces modernas. Combino criterio técnico con visión de producto para construir soluciones que realmente funcionan.",
  available: true,
  availableText: "Disponible para proyectos y/o Trabajos",
  location: "Buenos Aires, Argentina",
  email: "jallinskyluca@gmail.com",
  phone: "+54 9 11 27835152",
  linkedin: "https://www.linkedin.com/in/jallinskyluca/",
  instagram: "https://www.instagram.com/lucajallinsky_/",
  whatsapp: "https://wa.me/5491127835152",
  github: "https://github.com/JallinskyLuca",
  repository: "https://github.com/JallinskyLuca/Portfolio",
  cvUrl: "/cv-luca-jallinsky.pdf",
};

export const technologies = [
  "React", "Next.js", "Node.js", "TypeScript", "JavaScript",
  "Python", "MongoDB", "PostgreSQL", "Firebase", "Supabase",
  "Express", "NestJS", "HTML5", "CSS3", "Git",
  "Docker", "AWS", "Vercel", "Figma", "TailwindCSS"
];

export const capabilities = [
  {
    icon: "Server",
    title: "Arquitectura Backend",
    description: "Diseño APIs REST modulares y escalables con Node.js y Express. Tomo decisiones de arquitectura pensando en mantenibilidad, seguridad y crecimiento del sistema."
  },
  {
    icon: "Layout",
    title: "Desarrollo Full Stack",
    description: "Construyo productos completos de extremo a extremo: desde la base de datos hasta la interfaz. Con Next.js y React integro backend y frontend con cohesión y criterio de producto."
  },
  {
    icon: "Shield",
    title: "Calidad y Ownership",
    description: "Escribo código mantenible, documentado y bien estructurado. Trabajo con autonomía, me hago cargo de lo que construyo y priorizo la claridad por encima de la complejidad innecesaria."
  },
  {
    icon: "Zap",
    title: "Integración y Automatización",
    description: "Integro APIs de terceros, servicios cloud y herramientas de automatización. Reduzco fricción operativa y conecto sistemas para que el producto funcione mejor."
  }
];

export const projects = [
  ...clientProjects,
  {
    id: "franci-metalurgica",
    title: "Franci Metalúrgica",
    shortDescription: "Catálogo digital de puertas de chapa con filtros, comparador de modelos y consultas por WhatsApp.",
    category: "client",
    summaryKey: "projects.franciSummary",
    storyKey: "franci",
    outcomeKey: "projects.stories.franci.outcome",
    color: "#285361",
    tags: ["HTML", "CSS", "JavaScript", "Node.js", "WhatsApp"],
    link: "https://francimetalurgica.com",
    image: "/images/projects/franci-1.webp",
    demoMedia: [
      { type: "image", src: "/images/projects/franci-1.webp", alt: "Inicio y selección de modelos de Franci Metalúrgica" },
      { type: "image", src: "/images/projects/franci-2.webp", alt: "Catálogo de puertas con filtros" },
      { type: "image", src: "/images/projects/franci-3.webp", alt: "Presentación de la fábrica y proceso de trabajo" },
      { type: "image", src: "/images/projects/franci-4.webp", alt: "Galería del taller y fabricación" },
      { type: "image", src: "/images/projects/franci-5.webp", alt: "Guía interactiva del sentido de apertura de una puerta" },
      { type: "image", src: "/images/projects/franci-comparador.webp", alt: "Comparador de modelos de puertas" },
    ],
  },

];

export const projectDetails = [];

export const contactInfo = {
  email: personalInfo.email,
  phone: personalInfo.phone,
  location: personalInfo.location,
};

export const timelineData = [
  {
    year: "Octubre 2026 – Actualidad",
    title: "Fundador y CEO",
    organization: "GEB Soluciones Digitales",
    url: "https://gebsolucionesdigitales.com",
    description: "Fundé GEB Soluciones Digitales para desarrollar sitios web, sistemas de gestión y automatizaciones para negocios. Lidero la relación con clientes, la definición de soluciones y el desarrollo de los proyectos.",
    tags: ["Emprendimiento", "Desarrollo de software", "Automatización"],
    type: "experience"
  },
  {
    year: "2026",
    title: "Full Stack Developer",
    organization: "Proyectos Freelance y Personales",
    description: "Desarrollo de productos digitales completos: APIs, dashboards, plataformas educativas, e-commerce, aplicaciones en tiempo real. Stack moderno con React, Next.js, Node.js y TypeScript.",
    tags: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL"],
    type: "experience"
  },
  {
    year: "2024 \u2013 Presente",
    title: "Ingeniería en Sistemas de Información",
    organization: "UTN Buenos Aires",
    description: "Formaci\u00f3n en fundamentos de sistemas: algoritmos, bases de datos, redes, sistemas operativos, ingenier\u00eda de software. Aplicaci\u00f3n constante de los conocimientos en proyectos reales paralelos.",
    tags: ["Sistemas", "Algoritmos", "Bases de Datos", "Redes"],
    type: "education"
  },
  {
    year: "2023 \u2013 2024",
    title: "Desarrollador Frontend Freelance",
    organization: "Diversos Clientes",
    description: "Creaci\u00f3n de interfaces web modernas, dashboards de administraci\u00f3n y landing pages. Colaboraci\u00f3n directa con dise\u00f1adores y stakeholders para traducir requerimientos a productos funcionales.",
    tags: ["React", "JavaScript", "CSS3", "Figma"],
    type: "experience"
  },
  {
    year: "2023",
    title: "Bachillerato en Economía",
    organization: "Instituto Modelo San Martín de los Andes",
    description: "Formación secundaria con orientación en Economía.",
    tags: [],
    type: "education"
  },
  {
    year: "2022 \u2013 2023",
    title: "Formaci\u00f3n Autodidacta Intensiva",
    organization: "Online",
    description: "Inmersi\u00f3n total en desarrollo web full stack: HTML, CSS, JavaScript, React, Node.js, bases de datos. Proyectos personales para consolidar conceptos y construir portfolio t\u00e9cnico.",
    tags: ["HTML5", "CSS3", "JavaScript", "React", "Node.js"],
    type: "education"
  }
];

export const socialLinks = [
  { name: "LinkedIn", url: personalInfo.linkedin, color: "#0A66C2", icon: "Linkedin" },
  { name: "GitHub", url: personalInfo.github, color: "#6e7681", icon: "Github" },
  { name: "Instagram", url: personalInfo.instagram, color: "#E4405F", icon: "Instagram" },
  { name: "WhatsApp", url: personalInfo.whatsapp, color: "#25D366", icon: "MessageCircle" },
];
