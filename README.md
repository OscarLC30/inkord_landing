# Inkord · Landing de ventas

Vite + React + TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`) y `motion`.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run lint
```

- Textos ES/EN: `src/content.ts` (idioma guardado en `localStorage`).
- Formulario de demo: validación en `src/lib/demoRequest.ts`. `submitDemoRequest` aún no envía datos a ningún servicio.

## Marca y recursos

- Brandboard: Montserrat (títulos), Poppins (texto); colores #0F2033, #2950CC, #4476FC, #7FA9FD, #A1A8B2, #EBF3FF (`src/index.css`).
- Capturas del producto en `src/assets/shots/*.webp` (datos de ejemplo). Recorrido del producto en `src/tour.ts`.
- Skills de diseño vendorizados (solo texto, sin hooks ni scripts) en `.claude/skills`: impeccable, taste-skill y los de Emil Kowalski.

## Docker y link temporal (Cloudflare)

```powershell
docker build -t inkord-landing .
docker run --rm -p 8080:8080 inkord-landing
# Otra terminal: link público temporal
docker run --rm cloudflare/cloudflared:latest tunnel --no-autoupdate --url http://host.docker.internal:8080
```

O con compose: `docker compose --profile tunnel up --build` (el link `https://...trycloudflare.com` aparece en los logs del servicio `tunnel`).
