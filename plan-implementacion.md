# Plan de Implementación: Cuatro Grandes Mejoras para el Portfolio Luca Jallinsky

Este plan describe la arquitectura y los pasos para implementar las cuatro propuestas aprobadas:
1. **Fase 1:** Sistema de Filtros Dinámicos para Proyectos (animaciones fluidas con Framer Motion).
2. **Fase 2:** Línea de Tiempo Interactiva (educación en UTN y trayectoria).
3. **Fase 3:** Formulario de Contacto Moderno con validación y endpoint API local (`/api/contact`).
4. **Fase 4:** Página 404 Personalizada con diseño de terminal interactiva.

---

## Cambios Propuestos por Fases

### Fase 1: Filtros Dinámicos para Proyectos

#### [MODIFY] [data.js](file:///c:/Users/Luca/Desktop/Portfolio/data/data.js)
* Agregar a cada objeto de la lista `projects` una propiedad `category` (valores recomendados: `"fullstack"`, `"frontend"`, `"backend"`).

#### [MODIFY] [Projects.jsx](file:///c:/Users/Luca/Desktop/Portfolio/components/Projects.jsx) y [Projects.module.css](file:///c:/Users/Luca/Desktop/Portfolio/components/Projects.module.css)
* Crear una barra de pestañas (filtro por categorías: "Todos", "Full Stack", "Frontend", "Backend") arriba de la grilla.
* Usar `motion.div` de Framer Motion con el prop `layout` habilitado en las tarjetas. Esto reordenará automáticamente la grilla con animaciones fluidas (fluid transitions) al cambiar de filtro.
* Añadir animaciones `initial`, `animate` y `exit` con `AnimatePresence` para ocultar o revelar tarjetas con efecto de fade y escala.

---

### Fase 2: Línea de Tiempo Interactiva (Trayectoria)

#### [MODIFY] [data.js](file:///c:/Users/Luca/Desktop/Portfolio/data/data.js)
* Definir un arreglo `timelineData` estructurado con títulos, instituciones, períodos (ej. "2024 - Presente"), descripciones y etiquetas (ej. "UTN Buenos Aires", "Sistemas", "Frontend").

#### [NEW] [Timeline.jsx](file:///c:/Users/Luca/Desktop/Portfolio/components/Timeline.jsx) y [Timeline.module.css](file:///c:/Users/Luca/Desktop/Portfolio/components/Timeline.module.css)
* Diseñar un componente de línea de tiempo vertical.
* En el centro de la línea, incluir nodos interactivos que se resalten/iluminen al pasar el cursor o hacer scroll (usando `AnimateOnScroll`).
* Cada hito mostrará una tarjeta lateral organizada (educación a la izquierda, cursos/experiencia a la derecha, de forma alternada en escritorio y apilada en móvil).

#### [MODIFY] [app/page.js](file:///c:/Users/Luca/Desktop/Portfolio/app/page.js) y [Navbar.jsx](file:///c:/Users/Luca/Desktop/Portfolio/components/Navbar.jsx)
* Importar e integrar la sección `Timeline` justo debajo de `TechStack` en la página principal.
* Agregar el enlace "Trayectoria" (`id="timeline"`) a la barra de navegación para restaurar el scroll spy en esa sección.

---

### Fase 3: Formulario de Contacto Moderno y API Route

#### [MODIFY] [Contact.jsx](file:///c:/Users/Luca/Desktop/Portfolio/components/Contact.jsx) y [Contact.module.css](file:///c:/Users/Luca/Desktop/Portfolio/components/Contact.module.css)
* Reestructurar la grilla de contacto: la columna izquierda conservará los datos de redes y contacto; la columna derecha se reemplazará por un formulario interactivo con campos: Nombre, Correo y Mensaje.
* Controlar los estados del formulario en React (`inputs`, `errors`, `status` [idle, loading, success, error]).
* Implementar validaciones visuales instantáneas (correo con expresión regular, campos obligatorios completos).
* Diseñar un botón de envío premium con animaciones para indicar carga y mensajes de éxito con iconos animados de Lucide.

#### [NEW] [app/api/contact/route.js](file:///c:/Users/Luca/Desktop/Portfolio/app/api/contact/route.js)
* Crear un endpoint de API en Next.js App Router para procesar el envío de correos.
* Dejar lista la estructura (usando `nodemailer` o simulando una respuesta exitosa del servidor) para que Luca pueda colocar sus credenciales de envío en el futuro fácilmente.

---

### Fase 4: Página 404 Personalizada y Animada

#### [NEW] [app/not-found.js](file:///c:/Users/Luca/Desktop/Portfolio/app/not-found.js) y [app/not-found.module.css](file:///c:/Users/Luca/Desktop/Portfolio/app/not-found.module.css)
* Crear la página de error `not-found` nativa de Next.js.
* Diseñar una interfaz interactiva simulando una consola/terminal de comandos retro:
  * Texto de inicio de sesión de consola.
  * Mensaje de error personalizado en consola: "Error 404: Ruta no encontrada".
  * Botón interactivo de "Ejecutar comando: cd /home" que redirija suavemente a la página de inicio.
* Añadir un sutil parpadeo de cursor y fondo oscuro glassmorphic.

---

## Plan de Verificación

### Pruebas de Desarrollo
- **Filtros:** Comprobar que al alternar filtros, las tarjetas restantes se desplacen con suavidad y no causen parpadeos de contenido.
- **Formulario:** Probar validaciones con correos inválidos o campos en blanco; verificar que el endpoint local reciba correctamente el payload.
- **Timeline & Responsivo:** Asegurar que la línea de tiempo se apile en una sola columna en pantallas menores a 768px.
- **Página 404:** Escribir una URL inexistente (ej. `/test-error`) y validar que cargue la consola retro con retorno al home operativo.
