// ============================================
// PORTFOLIO DATA — Luca Jallinsky
// ============================================

export const personalInfo = {
  name: "Luca Jallinsky",
  role: "Full Stack Developer",
  tagline: "Full Stack · React · Node.js · Next.js · TypeScript",
  bio: "Estudiante de Ingeniería en Sistemas en UTN Buenos Aires. Diseño y desarrollo productos digitales completos: desde APIs robustas hasta interfaces modernas. Combino criterio técnico con visión de producto para construir soluciones que realmente funcionan.",
  available: true,
  availableText: "Disponible para proyectos",
  location: "Buenos Aires, Argentina",
  email: "luca.jallinsky@gmail.com",
  phone: "+54 9 11 1234-5678",
  linkedin: "https://www.linkedin.com/in/lucajallinsky/",
  instagram: "https://www.instagram.com/lucajallinsky/",
  whatsapp: "https://wa.me/5491112345678",
  github: "https://github.com/lucajallinsky",
  cvUrl: "#",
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
  {
    id: "teacher-guadi",
    title: "TeacherGuadi — Plataforma Educativa",
    shortDescription: "Plataforma educativa interactiva para enseñanza de inglés con dashboard de alumnos, gestión de contenido y sistema de progreso. Arquitectura Full Stack con React, Firebase y panel de administración completo.",
    tags: ["React", "Firebase", "Node.js", "CSS3", "Firestore"],
    link: null,
    color: "#3b82f6",
    image: "/images/project_edu.png",
  },
  {
    id: "ecommerce-platform",
    title: "E-commerce Full Stack",
    shortDescription: "Tienda online con ownership completo: modelo de datos en MongoDB, gestión de imágenes con cloud storage, storefront responsive y panel de administración. Arquitectura Full Stack orientada a escalar el catálogo.",
    tags: ["Next.js", "MongoDB", "Node.js", "Express", "Stripe"],
    link: null,
    color: "#8b5cf6",
    image: "/images/project_ecommerce.png",
  },
  {
    id: "real-time-chat",
    title: "Chat en Tiempo Real",
    shortDescription: "Implementación de WebSockets con Socket.io para mensajería instantánea en múltiples salas. Arquitectura pub/sub con Node.js y Express. Manejo de estado de conexiones concurrentes.",
    tags: ["Node.js", "Socket.io", "React", "Express"],
    link: null,
    color: "#ef4444",
    image: "/images/project_backend.png",
  },
  {
    id: "task-manager",
    title: "Task Manager — Gestión de Proyectos",
    shortDescription: "Aplicación de gestión de tareas con drag & drop, filtros avanzados, asignación de usuarios y notificaciones en tiempo real. Panel de analytics con métricas de productividad.",
    tags: ["React", "TypeScript", "PostgreSQL", "NestJS"],
    link: null,
    color: "#22c55e",
    image: null,
  },
  {
    id: "portfolio-web",
    title: "Portfolio Personal",
    shortDescription: "Este mismo portfolio: SPA con dark/light mode, animaciones Framer Motion, smooth scroll, accordion interactivos y diseño responsive. Foco en performance y experiencia visual premium.",
    tags: ["Next.js", "React", "Framer Motion", "CSS3"],
    link: null,
    color: "#f59e0b",
    image: null,
  },
  {
    id: "api-gateway",
    title: "API Gateway & Microservicios",
    shortDescription: "Arquitectura de microservicios con API Gateway centralizado, autenticación JWT, rate limiting y documentación Swagger. Implementación con Docker y orquestación de servicios.",
    tags: ["Node.js", "Docker", "NestJS", "PostgreSQL", "Redis"],
    link: null,
    color: "#06b6d4",
    image: null,
  }
];

export const projectDetails = [
  {
    id: "teacher-guadi",
    title: "TeacherGuadi — Plataforma Educativa",
    summary: "Plataforma web integral para la enseñanza de inglés con dashboard de alumnos, sistema de progreso y gestión de contenido dinámico.",
    color: "#3b82f6",
    details: {
      problem: "La gestión de clases de inglés se hacía de forma manual y dispersa. Los alumnos no tenían un lugar centralizado para acceder a materiales, hacer seguimiento de su progreso ni interactuar con el contenido de forma estructurada.",
      solution: "Diseñé una plataforma completa con autenticación de usuarios, dashboard personalizado por alumno, sistema de materiales organizados por nivel, tracking de progreso con métricas visuales y panel administrativo para gestionar todo el contenido.",
      techStack: "React para el frontend con componentes reutilizables, Firebase Authentication para el login, Firestore como base de datos en tiempo real, y Cloud Storage para archivos multimedia. CSS modular para mantener la consistencia visual.",
      learning: "Aprendí a manejar estados complejos en aplicaciones con múltiples roles de usuario, a diseñar modelos de datos flexibles en Firestore y a priorizar la experiencia del usuario final sobre la complejidad técnica."
    }
  },
  {
    id: "ecommerce-platform",
    title: "E-commerce Full Stack",
    summary: "E-commerce profesional con catálogo de productos, carrito, checkout y panel de gestión para administradores.",
    color: "#8b5cf6",
    details: {
      problem: "Se necesitaba una solución e-commerce completa que permitiera gestionar catálogo, inventario y pedidos sin depender de plataformas externas como Shopify, manteniendo el control total del stack.",
      solution: "Construí tanto el storefront público como el panel de administración. Implementé catálogo con filtros dinámicos, carrito persistente, checkout con integración de pagos, y un dashboard admin con CRUD completo de productos e imágenes.",
      techStack: "Next.js para SSR y SEO, MongoDB para el modelo de datos flexible del catálogo, Express como API REST, cloud storage para imágenes optimizadas y Stripe para procesamiento de pagos.",
      learning: "Entendí en profundidad la complejidad de un e-commerce real: manejo de inventario, optimización de imágenes, SEO de producto y la importancia de un flujo de checkout sin fricción."
    }
  },
  {
    id: "real-time-chat",
    title: "Chat en Tiempo Real",
    summary: "Aplicación de chat con Socket.io para mensajería instantánea en múltiples salas.",
    color: "#ef4444",
    details: {
      problem: "Quería explorar comunicación en tiempo real y entender los desafíos de mantener conexiones concurrentes, manejar reconexiones y sincronizar estado entre múltiples clientes.",
      solution: "Implementé un sistema de chat con salas dinámicas, indicadores de usuarios online, historial de mensajes persistente y manejo robusto de desconexiones/reconexiones.",
      techStack: "Socket.io para WebSockets bidireccionales, Node.js con Express como servidor, React para la interfaz y MongoDB para persistir el historial de mensajes.",
      learning: "Comprendí los patrones pub/sub, los desafíos del estado distribuido y la importancia del manejo de errores en comunicaciones en tiempo real."
    }
  },
  {
    id: "task-manager",
    title: "Task Manager — Gestión de Proyectos",
    summary: "Aplicación de gestión de tareas con drag & drop, filtros y analytics de productividad.",
    color: "#22c55e",
    details: {
      problem: "Los equipos pequeños necesitan una herramienta de gestión ágil sin la complejidad de Jira o Monday. Algo simple, visual y que se adapte a su flujo de trabajo.",
      solution: "Desarrollé un tablero Kanban con drag & drop, filtros por etiquetas/prioridad/asignado, sistema de notificaciones y un dashboard de analytics con métricas de velocidad del equipo.",
      techStack: "React con TypeScript para type-safety, NestJS como backend con arquitectura modular, PostgreSQL para relaciones complejas entre tareas/usuarios/proyectos y WebSockets para actualizaciones en tiempo real.",
      learning: "Profundicé en TypeScript tanto en frontend como backend, aprendí a diseñar schemas relacionales complejos y a implementar drag & drop accesible."
    }
  },
  {
    id: "portfolio-web",
    title: "Portfolio Personal",
    summary: "Portfolio profesional con animaciones premium, dark/light mode y diseño responsive.",
    color: "#f59e0b",
    details: {
      problem: "Necesitaba un portfolio que no solo mostrara mis proyectos, sino que comunicara mi nivel técnico y criterio de diseño a través de la experiencia misma del sitio.",
      solution: "Construí una SPA con smooth scroll, animaciones de revelación, acordeones interactivos, dark/light mode y un sistema de diseño completo con CSS custom properties.",
      techStack: "Next.js para el framework, Framer Motion para animaciones, CSS Modules con custom properties para theming dinámico, y Intersection Observer para scroll spy.",
      learning: "Aprendí que un portfolio es un producto en sí mismo. Cada detalle — la velocidad de las transiciones, el espaciado, la jerarquía tipográfica — comunica tu estándar de calidad."
    }
  },
  {
    id: "api-gateway",
    title: "API Gateway & Microservicios",
    summary: "Arquitectura de microservicios con gateway centralizado y orquestación Docker.",
    color: "#06b6d4",
    details: {
      problem: "Un monolito creciente se estaba volviendo inmantenible. Necesitábamos desacoplar servicios para que equipos distintos pudieran desarrollar y deployar de forma independiente.",
      solution: "Diseñé un API Gateway que centraliza autenticación, rate limiting y routing hacia microservicios independientes. Cada servicio tiene su propia base de datos y se comunica vía eventos.",
      techStack: "NestJS para el gateway y los servicios, PostgreSQL y Redis para distintas necesidades de datos, Docker Compose para orquestación local, y Swagger para documentación automática.",
      learning: "Entendí las complejidades reales de los microservicios: consistencia eventual, service discovery, manejo de fallos en cascada y la importancia de observabilidad con logs centralizados."
    }
  }
];

export const contactInfo = {
  email: "luca.jallinsky@gmail.com",
  phone: "+54 9 11 1234-5678",
  location: "Buenos Aires, Argentina",
};

export const socialLinks = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/lucajallinsky/", color: "#0A66C2", icon: "Linkedin" },
  { name: "GitHub", url: "https://github.com/lucajallinsky", color: "#f0f0f5", icon: "Github" },
  { name: "Instagram", url: "https://www.instagram.com/lucajallinsky/", color: "#E4405F", icon: "Instagram" },
  { name: "WhatsApp", url: "https://wa.me/5491112345678", color: "#25D366", icon: "MessageCircle" },
];
