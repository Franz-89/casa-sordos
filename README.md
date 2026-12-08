# Casa Sordos

Guía gratuita para adaptar una casa a personas sordas: las luces de colores avisan del timbre, del agua, de la
lavadora o del bebé. Web: **[casasordo.es](https://casasordo.es)**.

## Contenido del repositorio

| Carpeta / archivo | Qué es |
|---|---|
| `index.html`, `chapter1.html` … `colors.html`, `css/`, `assets/` | La web (GitHub Pages, rama `main`, dominio en `CNAME`). |
| [`blueprints/`](blueprints/) | Los 7 blueprints de Home Assistant (avisos de luz y móvil), con botones de importación. |
| `video/` | Proyecto Remotion de los vídeos explicativos (sin sonido, con texto en pantalla). Los vídeos ya renderizados están en `assets/video/`. |
| `docs/` | Textos fuente, storyboard de los vídeos y planes de trabajo (no se publican). |

## Vídeos

```bash
cd video
npm install
npm run render:all   # MP4 sin audio en ../assets/video/
npm run stills       # pósters JPG
```

## Publicación

GitHub Pages publica la rama `main` desde la raíz. `_config.yml` excluye las carpetas de trabajo
(`docs`, `video`, `shots`, `.taste-skill`).
