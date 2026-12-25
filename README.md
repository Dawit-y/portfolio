# Dawit Yimer's portfolio

React, Vite, Tailwind CSS 4 and [shadcn/ui](https://ui.shadcn.com), using the
[Notebook theme](https://tweakcn.com/r/themes/notebook.json) from tweakcn.

## Run it

```sh
npm install
npm run dev
```

`npm run build` type-checks and builds to `dist`; `npm run lint` runs ESLint.

## Change the content

- Projects, jobs, skills, certificates and links: `src/data/index.ts`
- Intro and About text: `src/components/sections/Hero.tsx` and `About.tsx`
- CV: replace `src/assets/Dawit-Yimer-cv.pdf`
- Colors and fonts: `src/index.css`

## Contact form

The form sends through EmailJS and reads these variables from `.env`:

```
VITE_APP_EMAILJS_SERVICE_ID
VITE_APP_EMAILJS_TEMPLATE_ID
VITE_APP_EMAILJS_PUBLIC_KEY
```
