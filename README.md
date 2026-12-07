# Premium Digital Wedding Invitation

A luxury, mobile-first, animated Indian wedding invitation website built with pure HTML5, CSS3, and lightweight Vanilla JavaScript. Designed to be easily customized for any couple with **zero coding required** and hosted **100% free** on GitHub Pages, Netlify, or Cloudflare Pages.

---

## Features

- **Animated Welcome Envelope**: 3D wax-sealed envelope that opens smoothly on click (with a *Skip opening* option).
- **Hero Section**: Full-screen couple portrait with gold arch framing and floating floral petal particles.
- **Couple Introduction & Family Blessings**: Staggered arched portrait cards for the bride and groom, plus elders' blessings and parent names.
- **Our Story Timeline**: Scroll-animated relationship milestones.
- **Live Countdown**: Real-time Days, Hours, Minutes, and Seconds calculated automatically from your configured wedding date.
- **Wedding Events**: Haldi, Mehndi, Sangeet, Wedding Ceremony, and Reception cards with date, time, venue, dress code, and Google Maps directions.
- **Photo Gallery & Lightbox**: Responsive photo grid with full-screen lightbox (click, keyboard `Esc` / `←` / `→` support).
- **Venue & Google Maps**: Embedded free Google Map (no API key required) + **Get Directions** button.
- **WhatsApp RSVP & Sharing**: Pre-filled WhatsApp RSVP form and one-tap **Share Invitation on WhatsApp** button.
- **Background Music Toggle**: Optional royalty-free MP3 playback (no autoplay on load) with a built-in gentle ambient chime fallback.

---

## Project Structure

```text
premium-wedding-invitation/
├── index.html              # Main HTML structure & SEO/Open Graph tags
├── css/
│   └── styles.css          # Mobile-first luxury ivory & champagne gold styling
├── js/
│   ├── wedding-data.js     # <-- EDIT THIS FILE to customize all wedding details
│   └── main.js             # Animations, countdown, lightbox, RSVP & music logic
├── assets/
│   ├── images/             # Replace with your own couple, venue & gallery photos
│   └── music/              # Optional: drop a royalty-free .mp3 file here
└── README.md               # Setup, customization & free deployment guide
```

---

## Quick Customization (No Coding Required)

1. **Edit Wedding Details**:
   Open `js/wedding-data.js` in any text editor (Notepad, VS Code, etc.) and update:
   - `bride` & `groom` names, parent names, and bios
   - `weddingDateISO` (format: `"YYYY-MM-DDTHH:MM:SS+05:30"`) and `weddingDateDisplay`
   - `events` (Haldi, Mehndi, Sangeet, Wedding, Reception dates, timings, venues, dress codes)
   - `venue` address, `googleMapsUrl`, and `googleMapsEmbedUrl`
   - `whatsappNumber` (include country code without `+` or spaces, e.g., `"919876543210"`)
   - `story.timeline` milestones and `galleryImages` captions

2. **Replace Photos**:
   - Place your photos inside `assets/images/`.
   - Keep the same filenames (`hero-couple.jpg`, `bride.jpg`, `groom.jpg`, `venue.jpg`, `gallery-1.jpg`, `gallery-2.jpg`) **or** update the file paths in `js/wedding-data.js`.
   - Tip: Compress large photos to under `500 KB` for instant mobile loading.

3. **Add Background Music (Optional)**:
   - Place a royalty-free `.mp3` file in `assets/music/wedding-theme.mp3`.
   - In `js/wedding-data.js`, set `music.src: "assets/music/wedding-theme.mp3"`.
   - Leave `music.src: ""` to use the built-in soft ambient chime.

---

## Free Hosting & Shareable URL Setup

### Option 1: GitHub Pages (Recommended — Free Forever)

1. Create a free account at [github.com](https://github.com) if you don't have one.
2. Create a new **Public** repository (e.g., `aarav-weds-ananya`).
3. Upload all files and folders from `premium-wedding-invitation/` into the repository (ensure `index.html` is in the root of the repository).
4. Go to **Settings → Pages** in your repository.
5. Under **Build and deployment → Source**, select **Deploy from a branch**.
6. Choose `main` branch and `/ (root)` folder, then click **Save**.
7. Wait 1–2 minutes. Your free shareable URL will appear at:
   ```text
   https://<your-username>.github.io/<repository-name>/
   ```
8. Share this link directly with guests via WhatsApp!

### Option 2: Netlify Free (Drag & Drop)

1. Go to [app.netlify.com](https://app.netlify.com) and sign in for free.
2. Click **Add new site → Deploy manually**.
3. Drag and drop the entire `premium-wedding-invitation` folder onto the page.
4. Netlify immediately gives you a free live URL (e.g., `https://aarav-ananya-wedding.netlify.app`).

### Option 3: Cloudflare Pages (Free)

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages → Create → Pages**.
2. Connect your GitHub repository or upload the folder directly.
3. Set build command to *(none)* and output directory to `/`.
4. Deploy to receive a free `*.pages.dev` URL.
