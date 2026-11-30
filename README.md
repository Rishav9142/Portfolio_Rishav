# Rishav Kumar — Portfolio

A personal portfolio presenting Rishav Kumar's background, skills, experience, projects, and research. Built as a responsive single-page React application with animated sections, smooth scrolling, and an in-page resume viewer.

## Features

- Introductory hero with links to GitHub, LinkedIn, and email
- About section with selected career and project highlights
- Filterable skills, education, and experience sections
- Project and achievement cards
- Resume preview and download
- Motion-powered transitions and smooth scrolling

## Tech stack

- React 19 and TypeScript
- Vite 8
- Tailwind CSS 4
- Motion
- Lenis
- Lucide React

## Getting started

### Prerequisites

- Node.js compatible with Vite 8
- npm

### Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server on port 3000 |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run the TypeScript compiler without emitting files |

## Project structure

```text
public/
  assets/                  Resume PDF served by the site
  favicon.svg
  site.webmanifest
src/
  components/              Portfolio sections and UI components
  data/portfolioData.ts    Portfolio content, links, skills, and experience
  App.tsx                  Page composition and resume modal state
  index.css                Global styles
  main.tsx                 Application entry point
```

## Updating portfolio content

- Edit `src/data/portfolioData.ts` to update the skills, education, experience, project cards, achievements, statistics, and social links.
- Replace `public/assets/Rishav_Kumar_Resume.pdf` to update the resume used by the site's download and preview controls.
- Update the page title and metadata in `index.html` when changing the portfolio identity or description.

## Production build

Run `npm run build` to generate the static site in `dist/`. Deploy that directory to any static hosting provider. To test the generated build locally, run `npm run preview`.
