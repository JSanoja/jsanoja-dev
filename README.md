# jsanoja.dev

Personal site of Juan Sanoja: an online CV in English (`/`) and Spanish (`/es`).

- **Stack:** Angular 22 (standalone components, signals), prerendered to static HTML at build time.
- **Content:** everything lives in [`client/src/app/content.ts`](client/src/app/content.ts), one object per language.
- **Hosting:** Firebase Hosting. A push to `prod` builds and deploys; pull requests get a preview URL.

## Local development

```bash
cd client
npm ci
npm start          # http://localhost:4200
npm run build      # static output in client/dist/client/browser
```

`npm run deploy` (from the repo root) builds and copies the output to `public/`, which is what Firebase serves.
