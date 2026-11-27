# GHOST OPS — React + Vite starter

## 1. Requirements
- Node.js 20.19+ or 22.12+
- npm

## 2. Install
```bash
npm install
npm run dev
```

## 3. Build
```bash
npm run build
```

## Included in this starter
- React + TypeScript + Vite
- Tailwind CSS v4 through the Vite plugin
- Motion route and modal transitions
- GSAP dashboard panel reveal
- Zustand persisted theme, environment, mission and layout stores
- Tactical dashboard layout
- Environment selector with sample remote backgrounds
- Mission objective checkboxes and create-mission modal
- Local-only chat UI placeholder
- Responsive CSS and reduced-motion preference

## Important
This is the frontend foundation. The Ghost chat is currently a local UI demo, not an AI connection. Quick-app buttons are placeholders. Connect your FastAPI backend in a later phase.

Replace the sample remote background URLs in `src/config/environments.ts` with your own optimized images in `public/backgrounds/` for reliable offline/local use.
