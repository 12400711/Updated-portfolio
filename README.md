# Moheb Yani | Portfolio

A responsive, animated personal portfolio for a React frontend developer based in Cairo, Egypt. It has a dark editorial look with a light mode, a working contact form, and project case studies.

<img width="1917" height="867" alt="image" src="https://github.com/user-attachments/assets/37c05e89-8ae9-4d7e-8846-1a6dc7e3e651" />


**Live site:** https://updated-portfolio-iota-taupe.vercel.app/

## Features

- Dark and light themes, saved between visits
- Staggered headline reveals, scroll-triggered sections and a scroll progress indicator
- Project showcase with expandable case-study details
- Contact form with validation, loading and error states, sending email through EmailJS
- Responsive layout from 320px to large desktops, with reduced-motion support
- Content kept in editable data files, separate from the components

## Tech stack

React 19 · TypeScript (strict) · Vite · Tailwind CSS v4 · Motion (Framer Motion) · Lucide icons · EmailJS

## Getting started

```bash
npm install
cp .env.example .env     # on Windows: copy .env.example .env
npm run dev              # http://localhost:5173
```

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run typecheck` | Run the TypeScript compiler without emitting |
| `npm run build` | Type-check and create the production build in `dist/` |
| `npm run preview` | Serve the production build locally |

## Contact form setup

The form sends email through [EmailJS](https://www.emailjs.com). Fill these in `.env`:

```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

Template variables: `{{from_name}}`, `{{reply_to}}`, `{{subject}}`, `{{message}}`. Only the public key belongs here; never add a private key. After deploying, restrict the key to your domain in the EmailJS dashboard (Security).

## Customizing content

| File | Content |
|---|---|
| `src/data/site.ts` | Contact details, photo path, CV path |
| `src/data/projects.ts` | Projects, links and case-study details |
| `src/data/skills.ts` | Skill groups |
| `src/data/experience.ts` | Education and training timeline |
| `src/styles/index.css` | Color tokens for both themes |

Put a portrait in `public/` and set `photo` in `site.ts`; put a CV PDF in `public/` and set `cvUrl`.

## Project structure

```
src/
├── components/   common, layout, sections, ui
├── data/         editable content
├── hooks/        theme, scroll and spotlight hooks
├── styles/       Tailwind theme and global CSS
├── types/        shared TypeScript types
├── App.tsx
└── main.tsx
```

## Deployment

**Vercel (recommended):** import the repository, framework preset Vite, build command `npm run build`, output directory `dist`. Add the three `VITE_EMAILJS_*` variables under Settings → Environment Variables, then redeploy.

**Netlify:** same build command and publish directory `dist`, with the same environment variables.

## License

MIT, see [LICENSE](LICENSE).
