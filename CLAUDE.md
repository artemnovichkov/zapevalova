# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Portfolio site for designer. Next.js + Tailwind, deployed to GitHub Pages.

## Development Commands

```bash
# Dev server
npm run dev

# Build
npm run build

# Export static site for GitHub Pages
npm run export

# Lint
npm run lint
```

## Project Structure

- `app/` - Next.js 14 App Router pages
- `app/page.tsx` - Main homepage (hero, about, contact sections)
- `app/layout.tsx` - Root layout with metadata
- `public/` - Static assets (avatar.png)
- `contacts.md` - Contact information source

## Deployment

- Auto-deployed via GitHub Actions on push to main
- Static export via Next.js (`output: 'export'`)
- basePath: `/zapevalova` (production only)
- Build output: `out/` directory
- Enable GitHub Pages in repo settings → Pages → Source: GitHub Actions

## Architecture Notes

- Single-page minimal portfolio
- Next.js 14 with App Router + TypeScript
- Tailwind for styling
- No server-side features (static export)
- Images: `unoptimized: true` for GitHub Pages compatibility
