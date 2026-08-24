# Nikita Ganzina — Portfolio Replica

A React + TypeScript + Tailwind CSS v4 + Framer Motion replica of the [nikitaganzina.com](https://nikitaganzina.com/) Framer portfolio for a direct-response video editor.

## Sections

Sticky nav (smooth-scroll anchors, mobile hamburger) · Hero with inline video chips and rotating metric tags · Testimonials marquee interleaved with ad clips · Count-up stats · Journey/About narrative blocks · Core Principles pillars · Workflow with orbiting keyword animation · Statement CTA · Portfolio category marquees + client logo grid · Contact form (budget slider, videos/month, floating word cloud) · FAQ accordion · Footer with giant repeated wordmark.

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4 (via `@tailwindcss/vite`, theme tokens in `src/index.css`)
- Framer Motion for scroll reveals, accordion, hero/nav transitions
- CSS keyframe-driven marquees and orbiting-keyword animation

## Note on media assets

This build was produced in a sandboxed environment without network access to `nikitaganzina.com` or `framerusercontent.com`, so the original photos/video clips could not be fetched. All media (testimonial avatars, ad-clip video placeholders, the profile portrait) is generated with styled CSS/gradient placeholders in the same aspect ratios and positions as the original. Swap in the real `framerusercontent.com` assets by replacing `AdClip` (`src/components/ui/AdClip.tsx`) and `Avatar` (`src/components/ui/Avatar.tsx`) with `<video>`/`<img>` elements pointing at the real files.

## Development

```bash
npm install
npm run dev      # start dev server
npm run build    # typecheck + production build
```
