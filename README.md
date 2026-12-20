# Manohar Dudhat — Java Backend Developer Portfolio

A responsive React + TypeScript portfolio built with Vite, Tailwind CSS and Framer Motion.

## Requirements
- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm

## Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Resume

Place the latest resume PDF at `public/resume.pdf`. The navigation and hero download links both use this file and download it as `Manohar_Dudhat_Java_Backend_Developer_Resume.pdf`.

## Update personal information

Edit `src/data.ts` to update the name, contact details, skills, projects and professional experience. Contact details are also displayed in the contact section of `src/App.tsx`.

## Add projects

Add another object to the `projects` array in `src/data.ts`. Use only real repository and demo URLs if you add link support to the project card.

## Contact form

The contact form currently validates required fields and opens the visitor's default email application with a pre-filled email addressed to `manohar.dudhat66@gmail.com`. It does not store submissions. For direct website submissions, connect a secure serverless endpoint or EmailJS and keep private credentials out of client-side source code.

## Deployment

Deploy the repository to Vercel, Netlify or another static hosting provider. Set the build command to `npm run build` and output directory to `dist`.
