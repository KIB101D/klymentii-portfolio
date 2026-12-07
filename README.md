# klymentii-portfolio

Portfolio of Klymentii Boiko, Full-stack / Product Engineer: hero with a short stack line, a showcase of projects with
screenshots and their own pages, experience and contacts, in Ukrainian, English and Polish.
Live: https://klymentii-portfolio.vercel.app

## Stack

Next.js 16 (App Router, fully static) · TypeScript strict · Tailwind CSS 4 · Vercel Analytics.

## Structure

```
src/
  app/[locale]/              home: hero (name sticker, status, intro, stack), project showcase (+ More), experience, contacts
  app/[locale]/work/[slug]/  project page: description, preview, task → solution → result (when set), stack, links
  proxy.ts                   redirects unprefixed paths by Accept-Language (x-default: /en)
  i18n/                      locale config and typed dictionaries (en.ts is the schema)
  content/projects.ts        all project texts in three languages
  content/site.ts            intro, status, stack line, contacts, experience
  public/previews/           project screenshots (set `preview` in projects.ts)
```

To change a project, edit `src/content/projects.ts`. A missing translation is a type error.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run typecheck` | TypeScript, including missing translation keys |
| `npm run lint` | ESLint |
