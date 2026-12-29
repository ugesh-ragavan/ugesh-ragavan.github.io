# Sathya Atha — 56th Birthday Webpage ✨

A three-stage interactive birthday celebration site ready for **GitHub Pages** (zero build step, pure static HTML/CSS/JS).

## Flow
1. **56th Birthday Cake & Candle** — Sculpted gold `56` candles with flickering flames. Supports real microphone blowing (with live breath meter) plus touch/countdown fallback. Blowing triggers a **full-screen golden flame spread & ember transition**.
2. **Floral Garden Showcase** — Overlapping transparent colorful flower PNGs surrounding Sathya Atha's center portrait and a glowing **Surprise** button.
3. **Synced 3D Keepsake Storybook** — Powered by `St.PageFlip` (side-by-side spread) with 15 memory photo slots on the left, Tamil lyrics on the right, and a fixed bottom **audio track slider** outside the book. The book automatically turns pages in sync with the birthday song (`0:00 – 3:04`).

## Adding Your 15 Image Links
Open `script.js` and edit the `image` field of each entry inside `BOOK_SLIDES` at the top of the file:
- You can use direct image URLs (`https://...`) or relative paths (`images/1.jpg`, etc.).
- Spreads 1–4 currently use web-optimized copies from `assets/sample-1.jpg` through `assets/sample-4.jpg`.
- Spreads 5–15 display graceful floral keepsake placeholders until you add their links.

## Publishing on GitHub Pages
1. Create a new GitHub repository and upload this folder's contents (`index.html`, `style.css`, `script.js`, `page-flip.browser.js`, `assets/`).
   - Tip: You can skip uploading the large original `images/` folder and the Tamil-named `.mp3` at the root if you only want the optimized files inside `assets/` (`assets/birthday-song.mp3`, `assets/sathya-center.jpg`, `assets/flowers/*.png`, etc.).
2. In your GitHub repo, go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`!
