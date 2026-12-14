# BESTIEFLIX — Netflix-Style Birthday Experience

A custom Netflix-themed birthday web experience built with vanilla HTML, CSS, JavaScript, and a lightweight Node.js/Express static server.

## Experience Flow & Default Profiles

1. **Intro Animation (`/`)**: Plays the full-screen borderless Netflix logo animation (`/assets/Netflix New Logo Animation 2019_4K_upscaled.mp4`), then dissolves seamlessly into the Profile Gate (append `?skipIntro=1` to skip the video).
2. **Profile Selection & PIN Lock (`/`)**: Four circular PIN-locked profiles, each unlocking a unique birthday destination:

| Profile ID | Default Name | Default PIN | Route | Experience |
| :--- | :--- | :--- | :--- | :--- |
| `p1` | Birthday Star | `1234` | `/home?profile=p1` | Birthday Premiere Home Page, Real Video Player & Letter Modal |
| `p2` | Memories | `2580` | `/memories` | "Seasons & Episodes" photo timeline with swipeable lightbox |
| `p3` | Squad Wishes | `0000` | `/wishes` | "Cast & Crew" birthday notes grid with heart reactions |
| `p4` | Secret Vault | `4321` | `/secret` | Post-credits surprise reveal with celebratory audio & confetti |

---

## Quick Customization (`/assets/birthday-config.js`)

Edit **`/assets/birthday-config.js`** to customize every screen across the site in one place:

| Field | Description | Example |
| :--- | :--- | :--- |
| `friendName` | Birthday person's name (shown in Hero, Memories, Wishes, Secret Vault) | `'MAYA'` |
| `turningAge` | Age / "Season" number | `'21'` |
| `logoSrc` | Path to your custom PNG wordmark logo | `'/assets/logo.png'` |
| `logoText` | Brand wordmark text (used as `alt` text, page titles, and logo fallback) | `'BESTIEFLIX'` |
| `tributeVideoSrc` | Local MP4 video played when pressing **Play** on the Home Hero banner (leave `''` for the cinematic preview fallback) | `'/assets/birthday-tribute.mp4'` |
| `catalogVideos` | Optional map of catalog item IDs to local MP4 paths (e.g. `{ 'cw-1': '/assets/clip1.mp4' }`) | `{}` |
| `profiles` | Array of 4 profiles (`id`, `name`, `pin`, `themeId`, `avatarImage`, `subtitle`, `route`, `isKids`) | `avatarImage: '/assets/p1.jpg'` |
| `hero` | Main Hero banner (`backdrop`, `maturity`, `match`, `year`, `duration`, `synopsis`, `birthdayLetter`, `cast`, `genres`, `mood`) | — |
| `memories` | Array of memory episodes (`id`, `season`, `episode`, `title`, `date`, `duration`, `location`, `caption`, `image`) | `image: '/assets/memory-1.jpg'` |
| `wishes` | Array of friend notes (`id`, `from`, `role`, `initials`, `accent`, `image`, `message`) | — |
| `secretGift` | Post-credits reveal (`headline`, `revealMessage`, `giftCodeOrLink`) | `'BESTIE-21-VIP-PASS'` |

> **Tip:** If you previously changed profile names or PINs using the in-app **Manage Profiles** modal, clear `localStorage` key `nf_profiles_v2_bday` (or change `storageKey`) to reset to the defaults in `birthday-config.js`.

---

## Drop-In Media Filenames (`/assets/`)

Place your personal images and videos directly inside the `/assets/` folder and reference them in `/assets/birthday-config.js`:

| File Path | Purpose | Config Field |
| :--- | :--- | :--- |
| `/assets/logo.png` | Custom Netflix-style wordmark logo (transparent PNG) | `logoSrc: '/assets/logo.png'` |
| `/assets/p1.jpg` | Profile 1 ("Birthday Star") circular avatar photo | `profiles[0].avatarImage: '/assets/p1.jpg'` |
| `/assets/p2.jpg` | Profile 2 ("Memories") circular avatar photo | `profiles[1].avatarImage: '/assets/p2.jpg'` |
| `/assets/p3.jpg` | Profile 3 ("Squad Wishes") circular avatar photo | `profiles[2].avatarImage: '/assets/p3.jpg'` |
| `/assets/p4.jpg` | Profile 4 ("Secret Vault") circular avatar photo | `profiles[3].avatarImage: '/assets/p4.jpg'` |
| `/assets/birthday-tribute.mp4` | Main birthday tribute video for the Home Page player | `tributeVideoSrc: '/assets/birthday-tribute.mp4'` |
| `/assets/memory-1.jpg` … `memory-6.jpg` | Custom memory episode & wish card photos | `memories[i].image` / `wishes[i].image` |
| `/assets/Netflix New Logo Animation 2019_4K_upscaled.mp4` | Full-screen intro animation (already included) | Loaded automatically on `/` |

If any profile avatar image is left blank or missing, the app automatically falls back to the classic smiling SVG avatar. If `tributeVideoSrc` is empty or missing, the Home player gracefully falls back to the cinematic preview player.

---

## Local Development & Deployment

### Run Locally
```bash
npm install
npm start
```
The Express server listens on `process.env.PORT || 3000` (default `http://localhost:3000`).

### Deploy on Render / Railway / Vercel
- **Render / Railway**: Connect your repository, set **Build Command** to `npm install`, and **Start Command** to `npm start`. The server automatically binds `0.0.0.0` on `process.env.PORT`.
- **Vercel**: `server.js` exports the Express `app` cleanly and serves `/`, `/profiles`, `/home`, `/memories`, `/wishes`, `/secret`, and `/assets/*` (including HTTP Range streaming for `.mp4` videos).
