# Portfolio de Juan Rodo Fidalgo

Web personal estática. Vite, sin framework (HTML + CSS + JavaScript). Publicada en Vercel desde GitHub.

- Repo: github.com/holautah/portfolio (rama `main`). Cada push a `main` publica en https://juanfidalgo.vercel.app
- Las notas de este proyecto viven en el vault, no aquí: `~/Documents/Vault/01 Proyectos/Portfolio/`.
  Lee `brief.md` (estado actual) y `log.md` (historia) al empezar; al terminar añade una entrada al log.
- Convenciones del vault: `~/Documents/Vault/00 Contexto/Convenciones.md`.
- Diseño de referencia: Figma `PERSONAL` (enlaces en el `brief.md` del vault).

## Comandos
- `npm install` la primera vez
- `npm run dev` para verla en local (http://localhost:5173)
- `npm run build` para comprobar que compila antes de hacer push

## Dónde está cada cosa
- `src/site.js`: textos personales, email, enlaces, CV, ficha técnica del about.
- `src/projects.js`: lista de proyectos (orden = orden en la web). Campos: slug, title, year, color, tags, cover, summary, info, media. `soon: true` = tarjeta "Coming soon".
- `public/media/<slug>/`: imágenes y vídeos de cada proyecto. Un `src` que acaba en .mp4/.webm se reproduce como vídeo en bucle sin sonido.
- `src/main.js`: vistas (home, índice `#/work`, proyecto `#/work/<slug>`) y comportamiento (menú lateral, controles tipográficos, modo oscuro, flechas del teclado).
- `src/style.css`: estilos; variables de color al principio.
- `proxy.js` + `vercel.json`: pantalla de contraseña de toda la web (Routing Middleware de Vercel). La clave es la variable `SITE_PASSWORD` en Vercel; si no existe, la web queda abierta. La página de contraseña es blanca y sin información a propósito.

## Filas de media en un proyecto
- `{ type: 'full', src }` ancho completo
- `{ type: 'pair', src: [a, b] }` dos en paralelo
- `{ type: 'half', src, align: 'left' | 'right' }` una a media anchura

## Reglas
- Juan es nuevo programando: explica en español y en lenguaje sencillo.
- No hagas push ni deploy sin que lo pida.
- Mantén el estilo del Figma; las imágenes actuales son provisionales (exportadas de Figma).
