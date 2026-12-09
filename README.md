# Portfolio · Ignacio Maria Furfaro

Sitio personal / CV de Ignacio Maria Furfaro: automatización de procesos (n8n), integraciones con APIs y webhooks, y proyectos como Ecko.

**En vivo:** https://portfolio-cv-omega-one.vercel.app

## Stack

- React 19 + TypeScript
- Vite (rolldown-vite)
- Tailwind CSS 3 (modo oscuro por clase `.dark`)
- Deploy en Vercel

## Desarrollo

```bash
npm install
npm run dev      # servidor local con recarga en caliente
npm run build    # chequeo de tipos + build de producción en dist/
npm run preview  # sirve el build localmente
npm run lint     # ESLint
```

## Estructura

```
index.html              # HTML base + script inline que aplica el tema antes de React
public/
  images/               # foto de perfil y capturas de proyectos
  privacidad.html       # política de privacidad (servida en /privacidad)
src/
  data/profile.ts       # contenido: perfil, links, skills y proyectos
  sections/             # secciones de la página (Hero, About, Projects, Services, Skills, Contact, Footer)
  components/           # Navbar y componentes de UI
  theme/useTheme.ts     # tema claro/oscuro guardado en localStorage
vercel.json             # rewrites (/privacidad y SPA)
```

## Editar contenido

- Perfil, skills y proyectos: `src/data/profile.ts`.
- Servicios: `src/sections/Services.tsx`.
- Imágenes de proyectos: van en `public/images/projects/` en dos tamaños WebP, `nombre-640.webp` y `nombre-1280.webp` (640 y 1280 px de ancho). En `profile.ts` el campo `image` lleva la ruta sin sufijo (`/images/projects/nombre`) y el navegador elige el tamaño que le conviene.
- Foto de perfil: `public/images/fotocarnet-320.webp` y `fotocarnet-640.webp` (cuadradas). Si la cambiás, actualizá también el `preload` de `index.html`.
- Imagen de preview para links (`public/og-image.png`, 1200x630): es una captura del hero. Regenerala si cambia el hero.
- `public/robots.txt` y `public/sitemap.xml` apuntan a la URL de Vercel: actualizalos si cambia el dominio, igual que las etiquetas de `index.html`.

## Deploy

El sitio está publicado en Vercel como proyecto Vite estático (salida en `dist/`). `vercel.json` sirve `/privacidad` y redirige el resto de las rutas a la SPA.
