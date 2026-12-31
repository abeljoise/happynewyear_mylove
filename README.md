# A Little Universe, Just For You ❤️

A dreamy, romantic, playful, and interactive New Year website made for **Lenita** by **Abel**.

It combines two concepts:
1. **A New Year With My Favourite Human**
2. **Reasons I Want You in My 2027**

Built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**. No database required — everything works out of the box and deploys seamlessly to **Vercel**.

---

## ✨ What's Inside

1. **Welcome** — Full-screen dreamy night sky with twinkling stars, glowing crescent moon, subtle floating hearts, and handwritten annotations.
2. **Our Little Story** — Vintage scrapbook polaroid timeline featuring **December 5**, a highlighted **December 8** first-date frame, and editable future milestone placeholders with expandable memory notes.
3. **Reasons I Want You in My 2027** — Interactive 12-star constellation in a deep purple night sky with glowing connecting lines, floating reason cards, a `0/12` discovery counter, and a completion animation.
4. **The Boyfriend Nonsense Department** — Five interactive exhibits:
   - **Suspicious Gift Box** (animated box opening + random romantic surprises + hearts & confetti)
   - **Fake Love Calculator** (animates 0% → 99% then throws a maximum-love-exceeded ERROR)
   - **Official Girlfriend Certificate** (for Lenita, with animated rotating seal)
   - **Forbidden Button** (`DO NOT PRESS THIS BUTTON.` with the 4-message sequence)
   - **Secret Envelope** (`Open only if you miss me.`)
5. **Our 2027 Bucket List** — Shared journal checklist with animated checkmarks, icons, progress bar, and local device persistence (`localStorage`).
6. **The Final Love Letter & Fireworks Finale** — Sealed vintage envelope opening into a typewriter-animated handwritten letter (with a skip button), followed by an animated night-sky fireworks celebration and replay button.

**Extras:**
- Scroll progress indicator
- Responsive floating navigation & mobile menu
- Back-to-top button
- Secret clickable stars hidden around the page
- Floating hearts & sparkles on interactions
- Opt-in background music toggle
- Optional password-protected entrance
- Respects `prefers-reduced-motion`

---

## 🛠️ Easy Personalization (No Component Editing Needed!)

All personal text, dates, reasons, surprises, and settings live in `src/config/`:

| File | What you can edit |
| --- | --- |
| `src/config/relationship.ts` | Names, hero text, music path, optional password gate |
| `src/config/memories.ts` | Timeline dates (Dec 5, Dec 8, placeholders), notes, and photo paths |
| `src/config/reasons.ts` | The 12 constellation stars, messages, and annotations |
| `src/config/surprises.ts` | Gift box messages, love calculator text, certificate details, forbidden button, secret envelope, hidden stars |
| `src/config/bucketList.ts` | The 2027 bucket list items and notes |
| `src/config/letter.ts` | The full editable love letter and New Year finale copy |

### Adding Your Photos
1. Drop your photos into `public/images/` (e.g., `dec-5.jpg`, `dec-8.jpg`).
2. In `src/config/memories.ts`, set `imageSrc: "/images/dec-8.jpg"`.
3. Recommended aspect ratio: `4:3` or `1:1`.

### Adding Background Music
1. Drop your MP3 file into `public/audio/our-song.mp3`.
2. (Optional) Update `music.src` in `src/config/relationship.ts` if you use a different filename.
3. Music **only** plays after the visitor explicitly clicks the music toggle button.

### Enabling the Password Gate
In `src/config/relationship.ts`:
```ts
passwordGate: {
  enabled: true,
  password: "dec8",
  ...
}
```

---

## 🚀 Getting Started Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build Check
```bash
npm run build
npm run start
```

---

## ☁️ Deploying to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and import the repository.
3. Leave the default Next.js build settings (`npm run build`).
4. Click **Deploy**.

Made with love, a little madness, and an unreasonable amount of affection. ❤️
