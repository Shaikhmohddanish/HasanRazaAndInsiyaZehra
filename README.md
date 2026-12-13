## Wedding Invitation

A premium, cinematic digital wedding invitation featuring elegant Islamic design, royal palace doors, golden animations, and a memorable interactive opening experience.

## Overview

This project is a personalized digital invitation to the Walima of **Sayyed Hasan Raza** and **Insiya Zehra**. It combines traditional Muslim wedding aesthetics with modern web animations to create an elegant, immersive experience for guests.

## Features

- **Cinematic Hero Section** — Royal palace doors with an interactive opening animation.
- **Islamic-Inspired Design** — Elegant geometric patterns, ornamental arches, and refined typography.
- **Golden Visual Effects** — Atmospheric lighting, floating particles, and smooth transitions.
- **Interactive Invitation** — Guests click to begin the cinematic experience.
- **Wedding Details** — A dedicated section for the Walima ceremony.
- **Responsive Design** — Optimized for mobile phones, tablets, and desktops.
- **Smooth Animations** — Elegant transitions and scroll effects.
- **Accessibility** — Skip-intro option and reduced-motion support.
- **Optional Background Music** — Guest-controlled audio playback.

## Wedding Details

### Walima

- **Hosts:** Mr. & Mrs. Sayyed Alam Raza
- **Date:** Friday, 15 January 2027 (7th Sha'ban 1448 Hijri)
- **Time:** 8:00 PM to 12:00 AM
- **Venue:** Nadir Mandap Decorator, Hall No 1, Opp. Best Quarter, Behind Samna Nagar, Near Bus Depot Gate No 8, Malwani, Malad West, Mumbai
- **With best compliments:** Sayyed Mehndi Raza, Wasi Raza & Mohammed Raza, All Relatives & Friends

## Design Direction

- **Primary colors:** Emerald green, antique gold, and warm ivory
- **Visual style:** Royal, elegant, cinematic, and timeless
- **Inspiration:** Mughal-inspired architecture and luxury digital wedding invitations


## Technology

Use the technologies already established in the project. For a React-based implementation, suitable options include:

- React or Next.js
- TypeScript
- Framer Motion
- CSS 3D transforms and animations
- Responsive CSS

## Getting Started

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
cd YOUR_PROJECT_DIRECTORY
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in your terminal.

> These commands assume a Node.js project using npm. Adjust them to match the existing repository if needed.

## Editing the Details

Names, dates, venue, families and messages live in `src/data/wedding.ts`. A few texts are written directly inside the components in `src/components/`.

Link previews (WhatsApp, social media) use the web address set in `src/app/layout.tsx`, currently `https://invitation-hasan-insiya.vercel.app/`. If the invitation is published at a different address, set the `NEXT_PUBLIC_SITE_URL` environment variable (or change that fallback).

The QR code in `public/images/invitation-qr.png` opens the venue in Google Maps. If the venue changes, regenerate it: `npx qrcode -w 684 -o public/images/invitation-qr.png "YOUR-GOOGLE-MAPS-LINK"`

The hero picture and the link-preview picture are the same file, `public/images/wedding-artwork.png` (1200 × 800).

## Project Guidelines

- Use authentic wedding details and supplied images.
- Avoid fabricated information and placeholder content in the final website.
- Optimize images, animations, and media for mobile performance.
- Respect accessibility preferences and browser autoplay restrictions.
- Keep the interface clean, elegant, and easy to navigate.
- Do not include unnecessary RSVP forms.

## License

This project is a personalized wedding invitation website. Update the license according to the intended use and distribution of the project.
