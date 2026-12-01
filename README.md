# Double Drop Card

A privacy-friendly Bangla news photo-card maker. Create square, portrait, story and landscape graphics in your browser; uploaded photos and saved work stay on your device.

## Features
- Seven Vite multi-page routes with consistent responsive branding.
- 20 distinct template compositions and searchable template gallery.
- Bangla/English headline input, smart canvas-measured fit, manual font sizing and line breaks.
- Photo and logo upload (JPG, PNG, WebP), image crop positioning, zoom and image adjustments.
- Brand presets, favorites, saved designs, duplicate/delete, JSON import/export.
- Quick and Advanced modes, undo/redo, live canvas preview.
- PNG/JPEG export, social dimensions, custom dimensions and filename control.
- Local browser storage only; no accounts, server, analytics or image uploads.

## Requirements
Node.js 18+ and npm.

## Local installation
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```
The production output is `dist/`.

## GitHub deployment
1. Create a new empty repository on GitHub.
2. Extract this project and upload all files (including the HTML entry pages and `package-lock.json`).
3. Commit and push to the repository's default branch.
4. In Vercel choose **Add New Project**, import the repository, and continue.

## Vercel deployment
1. Visit https://vercel.com/ and sign in with GitHub.
2. Choose **Add New Project** and import this repository.
3. Confirm install command `npm install`, build command `npm run build`, and output directory `dist`.
4. Click **Deploy**. Open the deployment URL after the build completes.
5. No environment variables or backend services are required.

## Custom domain
In the Vercel project, open Settings → Domains and add your own domain. Configure the DNS records Vercel displays at your domain registrar, wait for verification, then confirm HTTPS is active. Replace the `https://example.com` placeholder in page canonical metadata and `public/sitemap.xml` with your verified domain before publishing.

## User guide
1. Open **Create Card** and upload a photograph.
2. Type or paste a Bangla/English headline. Auto Fit is enabled by default.
3. Choose a template and optionally apply a Brand Preset.
4. Use Advanced mode for typography, image treatment, logo visibility, footer and color adjustments.
5. Pick a social format and PNG/JPG, then download.
6. Save the design locally. My Designs can reopen, duplicate, export or delete it.
7. Export/import JSON to move designs between browsers. Presets can also be exported from the editor.

## Privacy and storage
All rendering is client-side. Design data and image data URLs are stored in the current browser's localStorage. Browser storage can be cleared by the browser, may hit quota limits, and does not synchronize across devices. Export important work as JSON. Use **Clear local data** on My Designs to remove saved content. Avoid storing highly sensitive unpublished material on shared devices.

## Included templates
Breaking News Red, Classic Newspaper, Modern News Portal, Broadcast News, Green & White News, Minimal White, Dark Red Premium, Image Dominant, Top Headline, Split Layout, Breaking Alert, Editorial Magazine, Bangladesh Inspired, Digital Newspaper, Premium Broadcast, Sports News, Business News, International News, Minimal Editorial, Special Announcement.

## Limitations
- The editor is browser-only; there is no cloud sync or server backup.
- Font choices use system Bengali fonts with Google Fonts CSS fallback (Hind Siliguri and Noto Sans Bengali). For fully offline use, add properly licensed font files and update the font-face declarations.
- Canvas text rendering depends on the browser's installed shaping engine and available Bengali fonts. Verify output on target devices before newsroom-wide production use.
- Cropping is controlled through zoom and position sliders rather than a precision freeform crop workspace.
- Social presets are common creative dimensions, not a guarantee of platform acceptance.
- A live Vercel deployment cannot be verified from this source package; deployment must be initiated in your own Vercel account.
