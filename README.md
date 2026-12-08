# Scholarship Auditions

A from-scratch React and Vite rebuild of ScholarshipAuditions.com. The site preserves the existing navigation, brand palette, program information, and source imagery while introducing a responsive design system, motion, accessible forms, and optimized WebP assets.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The production output is written to `dist/`. The original `.html` routes are retained for compatibility with the current site.

## Contact form

The contact experience includes client-side validation, loading, error, and success states. It intentionally does not transmit data until a production form service or API endpoint is connected.
