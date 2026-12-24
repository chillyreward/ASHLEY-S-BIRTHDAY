# This is us, down the line

A one-page Christmas and New Year site made for Ashley. It opens like a Regency invitation sealed with wax, then runs as a season of letters, one for each chapter since the first of July 2026. It ends with a handwritten-style letter and a countdown to midnight on New Year's Eve in Nairobi.

**Live:** [ashley-s-birthday.vercel.app](https://ashley-s-birthday.vercel.app)

## What's on the page

| Section | Component | What it does |
|---|---|---|
| Seal | `src/components/hero.tsx` | The opening invitation. Breaking the wax seal reveals the site. |
| Letters | `src/components/letters.tsx` | A timeline rail of chapters, each with its date, a few lines and its photos or clips. Photos keep their real shape in a masonry grid and open in a lightbox. |
| Wishes | `src/components/wishes.tsx` | Four ribboned wish cards. |
| Letter | `src/components/letter.tsx` | The closing letter on paper, signed in script. |
| Countdown | `src/components/countdown.tsx` | Days, hours, minutes and seconds to the New Year (EAT, UTC+3), and a "Make a wish" button that throws confetti. |

## Changing the words and photos

Everything Ashley reads lives in **`src/data/story.ts`**:

- `SITE`: her name, the title, the subtitle and the countdown moment (`newYear`, stored in UTC).
- `CHAPTERS`: one entry per chapter (`date`, `month`, `title`, `text`, optional `media`).

To add a photo or clip:

1. Put the file in `public/media/` using the existing naming: `p-MMDD_HHMM.jpg` for photos, `v-<timestamp>.mp4` plus a `.jpg` poster for videos.
2. Add it to that chapter's `media` in `story.ts`.
3. Add its pixel size to `src/data/sizes.ts`, so the grid reserves the right space and never crops it.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
```

Pushing to `main` deploys to Vercel automatically.

## Built with

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Motion for the seal and reveals, canvas-confetti, and self-hosted fonts (Cormorant Garamond, EB Garamond, Pinyon Script, Inter) through Fontsource.

The design brief (palette, type scale, layout and what was deliberately avoided) is in [`DESIGN.md`](DESIGN.md). Animations and confetti are switched off for anyone who has reduced motion turned on.

---

Made by Lenny, for Ashley, 2026.
