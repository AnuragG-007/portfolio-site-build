<div align="center">

# Anurag Gaikwad — Engineering Portfolio

**AI/ML engineering • Backend systems • Full-stack project case studies**

![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)

[GitHub](https://github.com/AnuragG-007) · [LinkedIn](https://www.linkedin.com/in/anuraggaikwad-tech) · [Getting started](#getting-started)

</div>

## Overview

A responsive engineering portfolio built with the Next.js App Router to present AI/ML and software engineering projects, technical skills, education and contact information. The site is designed around project case studies rather than a simple list of technology names, linking implementations, live demos and explanations of design decisions.

## Highlights

- Reusable sections for introduction, experience/education, technical skills, projects and contact.
- Project cards with technology badges and repository links where available.
- Dedicated technical case-study pages for selected ML and AI systems.
- Responsive HUD-inspired visual style, animated backgrounds and reusable Radix-based UI components.
- App Router layouts, shared typography and metadata.

## Featured engineering case studies

The current site includes three projects with dedicated case-study routes:

| Project | Engineering focus | Links |
| --- | --- | --- |
| Steam GameFinder | Semantic retrieval, intent parsing and hybrid ranking | [Repository](https://github.com/AnuragG-007/steam-games-search-recommend) · [Demo](https://steam-games-amg.vercel.app/) |
| LegalWork.AI | Document extraction, domain-specific PEGASUS / LED inference and long-document summarization | [Repository](https://github.com/AnuragG-007/nlp-legal-document-summarizer) · [Demo](https://legalsum.vercel.app/) |
| QuantMind Alpha | Financial sequence modeling and API-driven analytical visualizations | [Repository](https://github.com/AnuragG-007/LSTM-financial-dashboard-build) · [Demo](https://stock-pred-lstm.vercel.app/) |

The portfolio also contains additional project cards without linked repositories or case studies. Project details here describe the site content; the respective project repositories are the source of truth for current implementations.

## Site architecture

```mermaid
flowchart TD
    Root["App Router shared layout"] --> Home["Home page"]
    Home --> Navigation["Navigation and hero"]
    Home --> Background["About, education and skills"]
    Home --> Projects["Project cards"]
    Home --> Contact["Contact"]
    Projects --> Case["Dedicated case-study routes"]
    Projects --> External["Repository / demo links"]
```

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16, React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS, custom CSS animations |
| Components | Radix UI / shadcn-style primitives, Lucide icons |
| Project content | React components and static case-study pages |

## Getting started

Use Node.js compatible with Next.js 16.

```bash
git clone https://github.com/AnuragG-007/portfolio-site-build.git
cd portfolio-site-build
npm ci
npm run dev
```

Open `http://localhost:3000`. Build and run the production bundle with:

```bash
npm run build
npm start
```

No application backend or API key is needed for the portfolio itself.

## Repository structure

```text
app/
├── layout.tsx
├── page.tsx
├── globals.css
└── projects/
    ├── legal-led-summarization/page.tsx
    ├── steam-games-recommendation-engine/page.tsx
    └── stock-timeseries-analysis/page.tsx
components/
├── navbar.tsx
├── hero.tsx
├── about.tsx
├── education.tsx
├── skills.tsx
├── projects.tsx
├── contact.tsx
└── ui/
public/
package.json
```

## Maintaining the portfolio

- Update project cards in [components/projects.tsx](components/projects.tsx) and add case-study routes under `app/projects/`.
- Keep case studies aligned with the latest project implementation and verified results.
- Add SportVision AI and BookHub case-study pages as the portfolio expands.
- Improve accessibility, metadata, automated checks and performance; exclude generated `.next/` build artifacts from version control.

