# Fahil Namia — Neo-Brutalist Portfolio

A responsive, JavaScript-only Next.js portfolio starter based on the Neo-Brutalist design brief, enhanced with Motion (formerly Framer Motion).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Main files

- `app/page.js` — homepage content and sections
- `app/globals.css` — colors, typography, responsive layout, borders, hard shadows, button interactions, and dot pattern
- `app/layout.js` — document metadata and global CSS import
- `motion` — scroll reveals, staggered entrances, hover interactions, and reduced-motion support

## Before publishing

1. In `app/page.js`, replace `replace-with-your-email@example.com` with your real contact email.
2. Update the About, Experience, Education, and project descriptions to match your preferred public profile.
3. Add your real GitHub, LinkedIn, and live project URLs when ready.
4. Replace or supplement the CSS geometric artwork with SVG exports from the Figma Brutalist Shape Elements pack:
   https://www.figma.com/design/PDBLkHAtqePuRquHgBEO4B/FREE---Brutalist-Shape-Elements-Mega-Pack--Community-?node-id=0-1

## Design tokens

- Yellow: `#ffe17c`
- Charcoal: `#171e19`
- Sage: `#b7c6c2`
- White: `#ffffff`
- Black: `#000000`
- Borders: `2px solid black`
- Hard shadows: `4px 4px 0 #000` and `8px 8px 0 #000`

Cabinet Grotesk and Satoshi are loaded from Fontshare. A system-font fallback is included.

## Motion animations

The homepage uses Motion for React (`motion/react`), the current package/API from the Framer Motion project. It adds entrance animations, scroll-triggered section reveals, staggered skill/project/timeline items, a physical project-card press effect, and a contact stamp spring. `MotionConfig` respects the visitor’s reduced-motion preference.

If you already have this project installed, run `npm install` to add the Motion dependency.
