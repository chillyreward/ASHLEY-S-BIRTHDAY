# Ashley's 19th Birthday — Interactive Love Letter & Digital Scrapbook 💖

A cinematic, interactive, pink-themed digital birthday experience built for **Ashley's 19th Birthday** on **August 3, 2026**.

This application is designed as a private digital scrapbook and interactive love letter documenting relationship milestones, personal qualities, favorite memories, interactive surprises, an emotional birthday letter, a 19-candle wish ceremony, and a final reveal.

---

## 🌟 Features Overview

1. **Phase 4A — Cinematic Photo Opening**
   - Soft focus-and-blur transition on Ashley's portrait photographs (`ashley-01.jpg` and `ashley-02.jpg`).
   - Floating film grain, ambient pink lighting, and progressive narrative sequence ending with the `OPEN ♡` trigger button.

2. **Phase 4B — Relationship Story Timeline**
   - 9 interactive milestone chapters featuring rotated polaroids (-2° to +2°), scroll parallax, background pink gradient shifts, and interactive memory detail modals.

3. **Phase 4C — 19 Things About Ashley**
   - Single interactive card deck displaying `01 / 19` through `19 / 19`.
   - Directional spring slide animations, mobile touch drag gestures (`drag="x"`), and keyboard arrow navigation (`ArrowLeft` / `ArrowRight`).

4. **Phase 4D — Interactive Memory Scrapbook**
   - Washi-taped polaroid photo cards with handwritten captions (`Dancing Script`), subtle hover lift physics, discovery badges, and a full-screen image lightbox.

5. **Phase 4E — Digital Surprises Gift Wall**
   - Interactive grid of envelopes, gift boxes (shake animation), cards, photos, and letters with unwrap animations.

6. **Phase 4F — Birthday Letter**
   - Cream paper stationery aesthetic with serif typography, progressive paragraph fade-ins, and handwritten closing signatures.

7. **Phase 4G — Make a Wish (19-Candle Cake)**
   - Dreamy nighttime pink atmosphere with 19 individually extinguishable flickering candles, tap/keyboard interactions, soft celebratory confetti bursts (`canvas-confetti`), and birthday message reveal.

8. **Phase 4H — Final Reveal**
   - Final emotional reveal sequence (*“Wait...”* → *“One last thing.”* → *“Welcome to 19. ♡”*) over a full-screen portrait, complete with a subtle footer (*“Made especially for Ashley · August 3, 2026 ♡”*).

9. **Phase 4I — Optional Music System**
   - Non-autoplay background music controller (`♫`) positioned in the bottom-right corner with play, pause, mute, and graceful error handling.

10. **Phase 4J–4L — Mobile, Accessibility & Performance**
    - Responsive across 320px, 375px, 390px, 430px, tablet, and desktop viewports.
    - Full keyboard accessibility, visible focus indicators, `Escape` key dialog closing, screen reader labels, and `prefers-reduced-motion` integration.

---

## 🛠️ Technology Stack

- **Framework:** Next.js 16.2.12 (App Router, Turbopack, React 19.2.4)
- **Language:** TypeScript 5
- **Styling & Design Tokens:** Tailwind CSS v4, Vanilla CSS, Glassmorphic panels (`glass-panel`), Film Grain (`bg-grain`)
- **Animations:** Motion 12 (`motion/react`) with custom spring physics
- **Celebration Effects:** `canvas-confetti`
- **Typography:** Google Fonts (`Playfair Display`, `Plus Jakarta Sans`, `Dancing Script`)
- **Icons:** Lucide React

---

## 📁 File & Asset Locations

- **Personal Data & Text:** `src/data/birthday.ts` *(All text, memories, timeline chapters, 19 things, envelopes, letter, and wishes are configured here)*
- **Photographs:**
  - `public/images/ashley-01.jpg`
  - `public/images/ashley-02.jpg`
  - `public/images/ashley-03.jpg`
  - `public/images/ashley-04.jpg`
- **Audio:** `public/audio/birthday-song.mp3`
- **Components:** `src/components/`
  - `photo-opening.tsx` (Opening sequence)
  - `relationship-timeline.tsx` (Story timeline)
  - `nineteen-things.tsx` (19 Things card deck)
  - `memory-scrapbook.tsx` (Scrapbook polaroids)
  - `digital-surprises.tsx` (Digital gift wall)
  - `birthday-letter.tsx` (Letter component)
  - `birthday-cake-wish.tsx` (19 Candles cake)
  - `final-reveal.tsx` (Final reveal)
  - `audio-player.tsx` (Floating music player)
  - `navigation-bar.tsx` (Header progress bar)
  - `photo-lightbox.tsx` (Image lightbox overlay)

---

## 📝 How to Edit Personal Content

All personal stories, dates, quotes, memories, letter text, and wishes are centralized in **`src/data/birthday.ts`**:

1. **Name & Milestone Date:** Edit `name`, `age`, `birthDate`, and `formattedDate`.
2. **Timeline Chapters:** Update `relationshipTimeline` array objects (`title`, `date`, `location`, `description`, `quote`, `tag`).
3. **19 Things:** Update `nineteenThings` array items (`title`, `description`, `category`).
4. **Scrapbook Memories:** Update `memories` array (`caption`, `date`, `note`, `prompt`).
5. **Surprises Wall:** Update `surprises` array (`sender`, `title`, `instruction`, `content`).
6. **Birthday Letter:** Update `letter` object (`salutation`, `opening`, `paragraphs`, `closing`, `signOff`).
7. **Final Messages:** Update `finalSection` object (`line1`, `line2`, `line3`, `line4`, `footerText`).

---

## 🚀 Local Development Instructions

### Prerequisites
- Node.js 18.x or higher
- npm

### Setup Steps
```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev

# 3. Open in your browser
http://localhost:3000
```

### Production Build & Lint Checks
```bash
# Run ESLint quality check
npm run lint

# Build production static bundle
npm run build

# Start production server locally
npm run start
```

---

## 🌐 Deployment Instructions

This application is ready for zero-configuration deployment on **Vercel** or **Netlify**:

1. Push your repository to GitHub: `https://github.com/chillyreward/ASHLEY-S-BIRTHDAY.git`
2. Import the repository in [Vercel](https://vercel.com).
3. Select Next.js framework preset.
4. Deploy! Next.js will automatically generate optimized static pages.

---

## 💖 License & Dedicated To

Created especially for **Ashley's 19th Birthday** · August 3, 2026.
