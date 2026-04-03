# Vacation Planner Pro - Version 2

A GitHub-friendly React + Vite travel planning app that helps users:
- choose a destination based on budget, family size, and trip style
- generate a detailed day-wise itinerary
- compare DIY vs operator-style packages
- estimate travel budget
- prepare document / visa / forex / packing checklists
- export a travel report to PDF

## Quick start

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
```

The app is configured with `base: './'` in `vite.config.js`, so the generated `dist` folder is easier to publish on GitHub Pages or a static host.

## Core files

- `src/data/` - curated destination, package, and checklist data
- `src/utils/planner.js` - scoring, itinerary, budget, checklist logic
- `src/components/` - modular UI sections
- `src/App.jsx` - state orchestration and PDF export

## Notes

This version uses a curated static dataset for faster deployment and fewer moving parts.
Package pricing, visa rules, forex needs, and documentation requirements should always be verified before booking.
