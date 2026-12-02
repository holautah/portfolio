# Juan Rodo Fidalgo — Portfolio

Static site built with [Vite](https://vite.dev). No framework.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
```

## Edit content

- **Personal texts, email, links, CV:** `src/site.js`
- **Projects:** `src/projects.js`. Each project has a `slug`, `title`, `year`, `color` (caption band), `tags`, `cover`, `summary`, `info` and `media`.
- **Images and videos:** `public/media/<slug>/`. A file ending in `.mp4` or `.webm` plays as a muted loop, so you can use videos for covers and for project rows.

Media rows:

```js
{ type: 'full', src: 'media/repsol/01.webp' }                         // full width
{ type: 'pair', src: ['media/repsol/02.webp', 'media/repsol/03.webp'] } // two side by side
{ type: 'half', src: 'media/repsol/09.webp', align: 'right' }          // one, half width
```

To add a project, create its folder in `public/media/`, add an entry in `src/projects.js`, and it appears on the home grid, on the index and in the Prev/Next sequence. Set `soon: true` to show a "Coming soon" card.

## Deploy on Vercel

1. Push this repository to GitHub.
2. On vercel.com, sign in with GitHub → **Add New → Project** → import this repository.
3. Vercel detects Vite. Build command `npm run build`, output `dist`. Click **Deploy**.

Every push to `main` publishes a new version automatically.

## Password

The whole site can sit behind a password page (`proxy.js` + `vercel.json`).

- Turn it on: in Vercel → project → **Settings → Environment Variables**, add `SITE_PASSWORD` with your password (all environments), then redeploy.
- Change it: edit the variable and redeploy. Visitors who had the old one are asked again.
- Turn it off: delete the variable and redeploy.

Visitors stay signed in for 30 days on that browser.
