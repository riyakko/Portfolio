# Samantha Rianne T. Mariano — Portfolio

A modern, airy personal portfolio built with **React**, **Vite**, and **Tailwind CSS**. Designed around generous whitespace, crisp `1px` borders, progressive disclosure modals, and restrained GPU-composited motion that respects `prefers-reduced-motion`.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customization Guide

- **Projects & Links**: Update `src/data/projects.js` (title, summary, impact, architecture notes, stack, `liveUrl`, `repoUrl`, and thumbnail path in `public/images/`).
- **Skills & Stack**: Update `src/data/skills.js`.
- **Profile, Bio & Resume**: Update `src/data/profile.js`. Drop your resume PDF into `public/resume.pdf` and set `resumeUrl: '/resume.pdf'`.
- **In-Page Contact Form (Web3Forms)**:
  1. Get a free access key at [web3forms.com](https://web3forms.com/).
  2. Copy `.env.example` to `.env` and set `VITE_WEB3FORMS_KEY=your-key`.
  3. Without a key configured, the form automatically falls back to `mailto:`.

## Deployment

- **Vercel**: Import this repository on Vercel — Vite is auto-detected and `vercel.json` is preconfigured. Add `VITE_WEB3FORMS_KEY` in Project Settings → Environment Variables.
- **Netlify**: Connect the repo with build command `npm run build` and publish directory `dist`.
