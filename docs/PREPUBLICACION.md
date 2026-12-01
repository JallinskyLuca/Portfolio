# Preparación para GitHub y Vercel

Revisión: 1 de diciembre de 2026. Versión: 1.1.2.

## Código y seguridad

| Hallazgo | Acción |
| --- | --- |
| Next.js 16.2.4 y dependencias con 10 paquetes señalados por npm, uno crítico | Next.js 16.4.6, React/React DOM 19.3.1 y actualizaciones compatibles de dependencias. Auditoría posterior sin alertas conocidas. |
| API confirmaba mensajes sin entregarlos | POST `/api/contact` responde 410 sin leer el cuerpo ni afirmar éxito. El contacto visible usa enlaces directos. |
| Comandos heredados del prototipo rompían la terminal | Resolución con `Object.hasOwn` y pruebas con `constructor` y `__proto__`. |
| Dominio no confirmado y correo inconsistente en metadatos | URL mediante `SITE_URL` o dominio estable de Vercel; email unificado con el contacto confirmado. |
| Almacenamiento del navegador bloqueado rompía el tema | Lecturas/escrituras tolerantes a fallos y validación de valores. |
| Originales dentro de la carpeta pública | Trasladados a `reference`; archivos conservados. Solo las imágenes optimizadas permanecen en `public`. |
| Sin defensas HTTP explícitas | `nosniff`, denegación de enmarcado, política de referencia y bloqueo de permisos innecesarios. |

CSP limitada a `base-uri`, `object-src`, `frame-ancestors` y `form-action`: no bloquea scripts inline ni pretende ser una CSP estricta. No se agregó un nonce fijo ni se convirtió toda la página en dinámica. El optimizador solo admite las rutas locales usadas, sin parámetros adicionales; no se habilitaron imágenes remotas ni SVG peligrosos.

Búsqueda de patrones de claves privadas, claves AWS y tokens conocidos en los archivos preparados y 11 revisiones locales anteriores: sin coincidencias. Es un control por patrones, no garantiza ausencia de secretos ni detecta datos dentro de imágenes/PDF. `.env`, `.atl`, referencias originales, planes de trabajo anteriores, dependencias y salidas de compilación están excluidos de nuevas subidas por Git.

La publicación se prepara como un commit limpio basado en main remoto, sin subir el historial local intermedio ni sus capturas antiguas. Las etiquetas v1.0.0, v1.1.0 y v1.1.1 se conservan localmente; no se publican con `--follow-tags`, porque sus árboles incluyen material retirado del portfolio. No se fuerza ni reescribe el historial existente de GitHub.

## Validación local y rendimiento

- Auditoría npm final: 0 alertas conocidas en dependencias de producción y desarrollo.
- 60 pruebas aprobadas en 11 archivos y compilación de producción con Next.js 16.4.6.
- Verificación HTTP del servidor de producción: encabezados, ausencia de X-Powered-By, respuesta 410 de la API, robots/noindex local, CV accesible, optimización de imágenes válida y rechazo de rutas no permitidas.
- Los originales retirados de public responden 404. No se borraron los archivos fuente: permanecen en reference.
- Revisión visual en escritorio y viewport móvil de 390 px: retrato, portadas, apertura diferida de casos y galería. Sin errores de consola observados.
- Imágenes públicas: 44.059.759 bytes originales a 2.756.950 bytes publicados tras separar referencias y optimizar. Las 47 capturas WebP existentes bajaron de 4.111.078 a 2.711.144 bytes (34 %); retrato de 204.992 a 23.422 bytes. El peso total de archivos no equivale al peso de la primera visita.
- Miniaturas con tamaños responsivos y carga diferida; modal en un chunk bajo demanda. El efecto de cursor usa requestAnimationFrame sin renderizar React en cada movimiento y se oculta con movimiento reducido o puntero táctil.
- No se atribuye una puntuación Lighthouse ni un tiempo de carga medido: esas métricas deben medirse sobre el despliegue real.

## Enlaces y contenido confirmados

El titular corrigió Instagram y correo e indicó usar inicialmente el dominio gratuito de Vercel. El CV descargable se actualizó posteriormente con `Luca_Jallinsky_CV_FullStack_IA.pdf`, suministrado por el titular; se verificó que la copia coincide con ese archivo. Los proyectos sin enlaces suministrados mantienen URL y código privados. Se conservan los casos y capturas ya aportados para el portfolio, conforme a su aclaración; no se agregan repositorios de clientes.

| Destino | Estado |
| --- | --- |
| https://github.com/JallinskyLuca | HTTP 200 |
| https://github.com/JallinskyLuca/Portfolio | HTTP 200; main remoto observado en `6606938` antes de preparar esta entrega |
| https://francimetalurgica.com | HTTP 200 |
| https://gebsolucionesdigitales.com | HTTP 200; enlace existente en trayectoria, no agregado al caso sin confirmación adicional |
| https://www.linkedin.com/in/jallinskyluca/ | HTTP 405 en comprobación automática; el bloqueo no demuestra un enlace roto |
| https://www.instagram.com/lucajallinsky_/ | HTTP 200; corregido por el titular y sin parámetros de seguimiento |
| https://wa.me/5491127835152 | HTTP 200 y redirección a WhatsApp; no se enviaron mensajes |
| jallinskyluca@gmail.com | Corregido por el titular; no se enviaron correos de prueba |
| https://www.gusogi.com/ | HTTP 200; URL suministrada por el titular |
| https://lasub31.netlify.app/ | HTTP 200; URL suministrada por el titular |
| https://tiempos-de-pista.netlify.app/ | HTTP 200; URL suministrada por el titular |

Un HTTP 200 confirma una respuesta, no la titularidad ni el contenido. No se adivinaron URLs para Bruma, GEB Hardware, Herrería Tony o Sofía Pino. Los activos de todas las galerías y el CV se comprueban con pruebas locales.

## Datos y proveedores

- Responsable presentado: Luca Jallinsky; email de contacto confirmado arriba. No hay registro de usuarios, cobros, formularios operativos ni base de datos.
- localStorage solo guarda preferencias de idioma y tema. Terminal y ejemplos RAG se ejecutan en el navegador, sin enviar entradas a modelos.
- No se agregaron analítica, píxeles, mapas ni vídeos embebidos. Inter se obtiene durante la compilación con `next/font` y se sirve desde el sitio.
- Vercel puede tratar información técnica de las visitas y registros de seguridad. Revisar su configuración y proveedores antes de activar servicios adicionales. [Privacidad de Vercel](https://vercel.com/legal/privacy-policy).
- WhatsApp, LinkedIn, Instagram y GitHub se abren como servicios externos. Un enlace no acredita recepción de una consulta.
- Las imágenes originales conservadas en `reference` y los commits intermedios se mantienen locales. La rama publicada solo incluye las imágenes optimizadas del portfolio actual. Mover archivos fuera de `public` no basta para borrar un historial: por eso no se suben esas revisiones locales anteriores.
- Si se agregan contratación, formularios, pagos o métricas, reabrir la revisión para ese flujo real. No se presume una obligación universal de banner por preferencias funcionales.

Base revisada: [Ley 25.326, texto actualizado](https://www.argentina.gob.ar/normativa/nacional/64790/actualizacion), artículos 4–6, 9–10 y 14–16. Esta revisión técnica no certifica cumplimiento legal ni reemplaza los permisos del titular sobre el contenido.

## Publicación

1. Ejecutar auditoría npm, pruebas y build; revisar el diff antes de subir.
2. Subir el commit preparado sobre main remoto, sin forzar historial ni publicar las etiquetas locales anteriores. Mantener revisión contra main.
3. Importar en Vercel con Next.js y Node 24.x. Revisar que el plan elegido admita la actividad del sitio; Hobby tiene condiciones de uso personal no comercial.
4. Comprobar dominio estable, canonical, robots y sitemap en producción. Para CLI, `.vercelignore` excluye referencias y archivos de trabajo; para Git, lo decisivo es que esos archivos están fuera de `public` y no se importan.
5. Desde una sesión sin login, verificar que producción sea pública y que CV, WhatsApp, galerías y filtros funcionen.

Compilar o subir una rama no equivale a publicar en producción. GitHub Actions solo se considera aprobado después de observar su ejecución remota.
