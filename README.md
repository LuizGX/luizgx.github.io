# portfolio

My developer portfolio, built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), based on the [DevPortfolio template](https://github.com/RyanFitzgerald/devportfolio) by Ryan Fitzgerald (MIT, see `LICENSE-template.md`).

Live site: https://luizgx.github.io/portfolio/

## Editing

All content lives in [`src/config.ts`](src/config.ts): name, title, social links, about text, skills, projects, experience and education. Empty sections are hidden.

## Running locally

```sh
npm install
npm run dev      # http://localhost:4321/portfolio/
npm run build    # outputs to dist/
```

Every push to `main` builds and deploys the site through `.github/workflows/deploy.yml`.
