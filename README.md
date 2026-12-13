# Menu Metrix

A static one-page site for Menu Metrix, a local market research service for independent sit-down restaurants across the United States.

The page explains the full report, shows an illustrative sample for a fictional restaurant (Harbor & Oak Kitchen), and lets an owner request a short preview of the full report. The request form opens a prefilled email draft to `menumetrixreports@gmail.com`. There is no backend, no database, and no paid API.

## Develop

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

`npm run build` writes a static `dist/` folder.

## Deploy for $0

- **Vercel** or **Cloudflare Pages:** build command `npm run build`, output directory `dist`.
- **GitHub Pages:** publish the contents of `dist/`. If the site is served from a project subpath, set `base` in `vite.config.ts` to that path before building.

## Contact

- Email: menumetrixreports@gmail.com
- Instagram: [@menu.metrix](https://instagram.com/menu.metrix)
