# Allen Portfolio

A responsive personal portfolio website built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and Embla Carousel. The site is designed for deployment through GitHub and Netlify.

## Features

- Next.js 14 with App Router
- TypeScript components
- Tailwind CSS styling
- Framer Motion page and interaction animations
- Gooey animated hero headline
- Responsive project grid with external project links
- About section with linked education and experience logos
- Technical skills carousel
- Contact dock with email, LinkedIn, and X links
- Dark and light mode toggle
- Mobile-first layout fixes for carousel overflow, project sizing, and section spacing

## Sections

1. Home: animated headline and project preview grid
2. About: education and experience details
3. Technical Skills: auto-scrolling skills carousel
4. Contact: dock-style contact links
5. Footer: theme toggle and quote

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd portfolio-v02.1
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Development

### Available Scripts

- `npm run dev`: start the development server
- `npm run build`: build for production
- `npm run start`: start the production server
- `npm run lint`: run ESLint

### Project Structure

```text
portfolio-v02.1/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    AboutSection.tsx
    ContactDock.tsx
    ContactSection.tsx
    Footer.tsx
    GooeyText.tsx
    HomeSection.tsx
    HoverTextScramble.tsx
    Navbar.tsx
    SkillsCarousel.tsx
    SkillsSection.tsx
    TextScramble.tsx
    ThemeToggle.tsx
    ui/
  design/
  lib/
  public/
    images/
  package.json
```

## Customization

Update portfolio projects in `components/HomeSection.tsx`.

Update education and experience entries in `components/AboutSection.tsx`.

Update skills in `components/SkillsCarousel.tsx`.

Update contact links in `components/ContactDock.tsx`.

Theme colors and shared utility classes are defined in `app/globals.css`.

## Deployment

This site is intended to be pushed to GitHub and deployed with Netlify.

Recommended Netlify settings:

- Build command: `npm run build`
- Publish directory: `.next`

If Netlify detects the Next.js framework automatically, keep the detected settings unless the deployment requires custom configuration.

## Technologies Used

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Embla Carousel
- Lucide React
- PostCSS

