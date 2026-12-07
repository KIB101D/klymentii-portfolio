# klymentii-portfolio

Portfolio of Klymentii Boiko, Full-stack / Product Engineer: intro, contacts, eight projects with their own pages,
experience and stack, in Ukrainian, English and Polish.
Live: https://klymentii-portfolio.vercel.app

## Stack

Next.js 16 (App Router, fully static) · TypeScript strict · Tailwind CSS 4 · Vercel Analytics.

## Structure

```
src/
  app/[locale]/              home: name, intro, contacts, projects, experience, stack
  app/[locale]/work/[slug]/  project page: description, stack, demo and GitHub links
  proxy.ts                   redirects unprefixed paths by Accept-Language (x-default: /en)
  i18n/                      locale config and typed dictionaries (en.ts is the schema)
  content/projects.ts        all project texts in three languages
  content/site.ts            intro, contacts, experience and stack
```

To change a project, edit `src/content/projects.ts`. A missing translation is a type error.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run typecheck` | TypeScript, including missing translation keys |
| `npm run lint` | ESLint |
