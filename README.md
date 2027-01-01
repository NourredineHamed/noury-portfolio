# NOURY — Nourredine Hamed Personal Portfolio

**Full-Stack Software Engineer | IoT & Cloud Engineer | Video Editor**  
*"I build digital experiences and connected systems, and I create visual stories that make ideas memorable."*

A dark, cinematic personal portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, **Three.js**, and **Lucide Icons**. Designed with a static-first architecture for free deployment on **Vercel**, **Netlify**, or **Cloudflare Pages** with zero databases or paid APIs.

---

## Key Features

- **Interactive 3D Hero Stage (`HeroSculptureCanvas` & `HeroStage`)**
  - Procedural Three.js metallic sculpture with orbital telemetry rings, mouse-tracked lighting, gravitational particle field, and scroll parallax on desktop.
  - Lightweight touch-interactive fallback (`SignalFrameVisual`) on mobile and `prefers-reduced-motion` devices.
- **Engineering Showcase & 11-Section Case Studies (`/engineering`)**
  - Documents all **13 public GitHub repositories** across 5 categories (*Full-Stack & Enterprise Applications*, *IoT & Embedded Systems*, *Cloud & Distributed Systems*, *Cybersecurity & Data Integrity*, *Data Analytics & Machine Learning*).
  - Custom art-directed conceptual visuals (`ProjectVisualArtwork`) for every repository, paired with verified architecture diagrams, real R analysis charts, test counts, and honest scope notes.
- **Creative Studio (`/creative`)**
  - Cinematic environment structured for `16:9` and `9:16` video cuts, showreels, short-form editing, podcast & talking-head cuts, storytelling & pacing, color grading, sound design, and interactive before/after split comparisons.
- **About & Contact (`/about`, `/contact`)**
  - Factual academic background (Master's in IoT & Licence in Information Systems Development at ISET Mahdia), experience timeline, **Novation CITY 2023** award (*Sdrive*), **Scrum Fundamentals Certified (SFC)**, capability-grouped skills, 5 languages, direct contact channels, and downloadable CV (`/cv/Nourredine_Hamed_CV.pdf`).

---

## Project Structure

```text
noury-beyond-the-interface/
├── public/
│   ├── cv/Nourredine_Hamed_CV.pdf
│   ├── images/projects/          # Verified EV Charging & Smart Greenhouse R plots
│   └── icon.svg
├── src/
│   ├── app/
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── creative/page.tsx
│   │   ├── engineering/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx   # Static SSG case studies for all 13 repos
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── creative/             # CreativeStudioClient, CreativeModal, BeforeAfterSlider
│   │   ├── engineering/          # EngineeringCard, EngineeringShowcaseClient, ProjectVisualArtwork, ArchitectureDiagram
│   │   ├── hero/                 # HeroStage, HeroSculptureCanvas
│   │   ├── home/                 # TwoWorldsSection, FeaturedWorkShowcase, SignalFrameVisual
│   │   ├── layout/               # SiteHeader, SiteFooter
│   │   └── ui/                   # CursorEnvironment, InteractiveTiltCard, AnimatedHeadline, Reveal
│   └── data/
│       ├── site.ts               # Brand, availability, contact, CV & navigation
│       ├── engineeringProjects.ts# All 13 public repositories & case studies
│       ├── creativeVideos.ts     # Video gallery & discipline slots
│       └── about.ts              # Education, timeline, awards, languages & skills
└── package.json
```

---

## Run Locally

```bash
npm install
npm run dev
```

Open **http://localhost:3000** in your browser.

---

## Production Build & Free Deployment

```bash
npm run build
npm run start
```

Deployable directly on **Vercel** (free tier) with zero required environment variables.

---

## Author

**Nourredine Hamed (NOURY)**  
- GitHub: [@NourredineHamed](https://github.com/NourredineHamed/)  
- LinkedIn: [nourredine-hamed](https://linkedin.com/in/nourredine-hamed)
