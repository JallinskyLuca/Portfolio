# Portfolio de Luca Jallinsky

Portfolio bilingüe con casos de estudio, galerías y una demostración interactiva de RAG.

## Desarrollo y verificación

Requiere Node.js 24 y npm. Las versiones reproducibles están en `package-lock.json`.

```sh
npm ci
npm run dev
```

Antes de subir cambios:

```sh
npm audit --audit-level=moderate
npm test
npm run build
```

`npm run start` sirve la compilación de producción. GitHub Actions ejecuta auditoría, pruebas y compilación en cada push y pull request.

## Contenido

- `data/data.js`: contactos, redes, repositorio, CV, trayectoria y caso Franci.
- `data/clientProjects.js`: proyectos, enlaces y galerías. Mantener `link: null` cuando no hay URL pública autorizada; no usar `#` como sustituto.
- `data/translations.js`: textos en español e inglés.
- `data/aiWorkflows.js` y `data/ragDemo.js`: ejemplos de IA. RAG es una simulación local sin llamadas a modelos.
- `public/images/projects`: capturas optimizadas para la web.
- `reference`: originales conservados solo en el equipo de trabajo, fuera de `public` y excluidos de Git. No forman parte del repositorio publicado.
- `public/cv-luca-jallinsky.pdf`: CV descargable actualizado con el archivo `Luca_Jallinsky_CV_FullStack_IA.pdf` suministrado por el titular.

## Desplegar en Vercel

Importar el repositorio con preset **Next.js**, directorio raíz, Node.js **24.x**, instalación `npm ci`, compilación `npm run build` y directorio de salida automático. No configurar `out` ni exportación estática.

No se necesita base de datos, SMTP ni claves de modelos. Los contactos abren WhatsApp, LinkedIn o el cliente de correo. La antigua API `/api/contact` responde **410**, sin leer ni guardar mensajes.

Al principio se usa el dominio gratuito estable de Vercel mediante `VERCEL_PROJECT_PRODUCTION_URL`. Cuando exista un dominio propio confirmado, definir `SITE_URL=https://dominio-confirmado` y volver a desplegar. Usar solo un origen HTTPS, sin ruta, credenciales, consulta ni fragmento. Ver `.env.example`.

Las vistas previas y compilaciones sin dominio configurado llevan `noindex`; sitemap, robots y metadatos usan el mismo origen. `noindex` no restringe el acceso a un sitio privado.

Ver [docs/PREPUBLICACION.md](docs/PREPUBLICACION.md) para evidencias, alcance de la auditoría y comprobaciones de publicación.
