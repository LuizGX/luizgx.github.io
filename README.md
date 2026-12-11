# LuizGX.github.io

My developer portfolio, built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), based on the [DevPortfolio template](https://github.com/RyanFitzgerald/devportfolio) by Ryan Fitzgerald (MIT, see `LICENSE-template.md`).

Technology logos in `src/icons/` come from [Devicon](https://github.com/devicons/devicon) (MIT, see `src/icons/LICENSE-devicon`). The logos themselves are trademarks of their respective owners and are used here only to name the technologies.

Live site: https://luizgx.github.io/

## Editing

All content lives in [`src/config.ts`](src/config.ts): name, title, social links, about text, skills, projects, experience and education. Empty sections are hidden.

## Running locally

```sh
npm install
npm run dev      # http://localhost:4321/
npm run build    # outputs to dist/
```

Every push to `main` builds and deploys the site through `.github/workflows/deploy.yml`.
