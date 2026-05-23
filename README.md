# Hardal OG Image Generator

Automated Open Graph image generator for Hardal blog posts. Built with Next.js and `next/og`.

## Features

- **Single post**: Input metadata → live preview → download PNG
- **Bulk generation**: Upload CSV → preview all → download individually or all at once
- **API endpoint**: `/api/og?title=...&author=...&category=...&date=...`
- **Brand-consistent**: Hardal colors (`#141020` bg, `#E1FF82` accent), logo, category badges
- **1200×630px**: Standard OG dimensions, ready for social sharing

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel (5 minutes)

1. Push this repo to GitHub (public or private)
2. Go to [vercel.com](https://vercel.com) → Sign up with GitHub
3. Click **Add New Project** → Import this repo
4. Click **Deploy** — no config needed, Vercel auto-detects Next.js
5. Your live URL will be `https://hardal-og-generator.vercel.app` (or similar)

## CSV Format

Upload a CSV with these columns:

```csv
title,author,category,date
"How Server-Side Tracking Works","Berkay Demirbaş","Engineering","May 2026"
"GDPR Guide for E-Commerce","Hardal Team","Marketing","April 2026"
```

**Supported categories:** Blog, Engineering, Product, Marketing, Analytics, Case Study, Tutorial, News

## API Usage

```
GET /api/og?title=Your+Post+Title&author=Author+Name&category=Engineering&date=May+2026
```

Returns a `image/png` at 1200×630px. Can be used directly in `<meta og:image>` tags.

## Tech Stack

- Next.js 14 (App Router)
- `next/og` (Vercel OG Image Generation)
- Edge Runtime (fast, globally distributed)
- TypeScript

## Built With

This project was developed using Claude (Anthropic) as an AI coding assistant.
