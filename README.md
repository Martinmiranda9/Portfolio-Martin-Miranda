# Martin Miranda — Portfolio

Portfolio personal de **Martin Miranda**, desarrollador Full Stack en Córdoba, Argentina.

**Sitio:** [martinmiranda.info](https://martinmiranda.info)

---

## Sobre el proyecto

Landing de una sola página, bilingüe (español / inglés), con mis proyectos, experiencia, educación, stack tecnológico y certificaciones. Incluye modo claro/oscuro, scroll suave, paleta de comandos y animaciones.

## Stack

| Categoría     | Tecnología                          |
| ------------- | ----------------------------------- |
| Framework     | Next.js 14 (App Router)             |
| Lenguaje      | TypeScript                          |
| Estilos       | Tailwind CSS                        |
| Animaciones   | Framer Motion, Lenis                |
| Idiomas       | next-intl (`es` por defecto, `en`)  |
| Temas         | next-themes                         |
| Íconos        | Lucide React y SVG locales          |
| Métricas      | Vercel Analytics y Speed Insights   |
| Hosting       | Vercel                              |

## Estructura

```
src/
├── app/[locale]/      # Layout, página principal, proyectos, SEO (robots, sitemap, OpenGraph)
├── components/
│   ├── nav/           # Navegación y línea de tiempo
│   ├── page/          # Secciones: Hero, Experiencia, Educación, Stack, Certificaciones, Contacto
│   └── ui/            # Componentes reutilizables
├── data/              # Proyectos y stack tecnológico
├── i18n/              # Configuración de idiomas
└── lib/               # Constantes del sitio y utilidades
messages/              # Textos en español (es.json) e inglés (en.json)
public/                # Imágenes, favicon e íconos (icons/stack, icons/certs)
```

## Desarrollo

Requisitos: Node.js 18 o superior.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción
npm run lint
```

Para editar contenido:

- **Textos:** `messages/es.json` y `messages/en.json` (siempre en los dos idiomas).
- **Datos del sitio y redes:** `src/lib/constants.ts`.
- **Stack tecnológico:** `src/data/skills.ts` + el SVG en `public/icons/stack/`.
- **Proyectos:** `src/data/projects.ts`.

## Contacto

- GitHub: [github.com/Martinmiranda9](https://github.com/Martinmiranda9)
- LinkedIn: [martin-miranda](https://www.linkedin.com/in/martin-miranda-046367212/)
- Email: mirandamartin2001@gmail.com

## Créditos y licencia

Basado en la plantilla de portfolio de [Oriol Morros Vilaseca](https://github.com/omorros), publicada bajo licencia MIT. Ver [LICENSE](LICENSE).
