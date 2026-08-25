# شاباش — Shabash

A wedding guest photo-sharing app for wedding halls. Every table gets a QR code;
guests scan it, send the photos they just took, and a live shared album builds
itself over the course of the night. The couple or the venue reviews everything
from a lightweight admin panel.

Persian-first, RTL throughout, mobile-first, and built to put in front of a
wedding hall owner.

**Runs on ordinary shared hosting** — DirectAdmin, cPanel, anything with PHP.
No Node.js on the server, no database, no third-party service. Photos are stored
as files on your own host.

## Routes

| Route | What it is |
| --- | --- |
| `/` | Marketing landing page |
| `/demo/zeinab-parsa` | Guest upload page (what a guest sees after scanning) |
| `/demo/zeinab-parsa?t=7` | Same page, pre-tagged with table 7 |
| `/demo/zeinab-parsa/gallery` | Public live album with table filters and lightbox |
| `/admin` | Password-gated dashboard |
| `/admin/events/zeinab-parsa` | Photo moderation, QR codes, shareable links |
| `/print/demo` | Printable QR table cards (A4) |

## Tech stack

- **Next.js 16** (App Router, `output: "export"`) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (CSS-first theme tokens in `app/globals.css`)
- **Motion** (Framer Motion) for entrance and micro-interactions
- **Lucide** icons, **qrcode** for QR generation
- **PHP 7.4+** backend in `api/` — no framework, no database, no extensions
  beyond a default install

Dana is used for all typography, loaded locally from `public/fonts/dana`.

---

## Putting it live on a DirectAdmin host

### 1. Upload the zip

Take **`shabash-upload.zip`** and, in DirectAdmin:

1. **File Manager → `public_html`**
2. **Upload** the zip
3. Right-click it → **Extract**
4. Delete the zip

That's the site live. Open your domain — it already works.

### 2. Change the password

Open `public_html/api/config.php` (File Manager → right-click → **Edit**) and
change these two lines:

```php
const ADMIN_PASSWORD = 'shabash';                          // your password
const ADMIN_SECRET   = 'change-me-to-a-long-random-string'; // any long random text
```

The same file holds the couple's names, date, venue and table count — set those
for a real event. Save. That is the entire configuration.

### Rebuilding the zip

After changing any code:

```bash
npm run package
```

> Uploading into a subfolder instead of the domain root? Set the folder name
> first, so links and QR codes point to the right place:
>
> ```bash
> $env:NEXT_PUBLIC_BASE_PATH="/shabash"; npm run package
> ```
>
> Nothing else needs changing — the `.htaccess` 404 path is set during
> packaging, and the PHP backend never stores the subfolder in image URLs.

### 3. Check it

Open your domain on your phone. Then:

- `yourdomain.com/demo/zeinab-parsa?t=3` — send a photo
- `yourdomain.com/demo/zeinab-parsa/gallery` — it should be the first photo
- `yourdomain.com/admin` — log in with your password

The `uploads/` folder is created automatically on the first upload. If you get a
"دسترسی نوشتن" error, set `public_html` permissions to **755** in File Manager.

### 4. Turn on HTTPS

In DirectAdmin: **SSL Certificates → Free & automatic certificate from
Let's Encrypt**. Do this before a real event — phone cameras and the copy-link
buttons only behave properly on `https://`.

---

## Also publishing to GitHub Pages

GitHub Pages serves static files only — it cannot run the PHP backend. So the
Pages build runs in **demo mode**: the guest upload, the album and the admin
panel all work against a store inside the visitor's browser. Nothing is saved to
a server, and a page reload clears it. A banner on every page says so, in
Persian, so nobody mistakes it for a real album.

That makes Pages a good shareable showcase link, and DirectAdmin the place where
real weddings run. Same codebase, one build flag.

1. Push this repo to GitHub.
2. **Settings → Pages → Source → GitHub Actions.**
3. Push to `main`. `.github/workflows/deploy.yml` builds and publishes to
   `https://<user>.github.io/<repo>/`.

The base path is worked out automatically, so links, images and QR codes resolve
whether you use a project URL or a custom domain.

The workflow deliberately runs `npx next build` rather than `npm run build`, then
deletes `out/api`: **Pages serves `.php` as plain text**, so shipping the backend
there would publish `ADMIN_PASSWORD` and `ADMIN_SECRET` from `api/config.php` for
anyone to read.

To preview the Pages build locally:

```bash
NEXT_PUBLIC_BASE_PATH=/repo NEXT_PUBLIC_DEMO_MODE=1 npx next build
```

The demo admin password is `shabash`, or set `NEXT_PUBLIC_DEMO_ADMIN_PASSWORD`.
It is not security — in demo mode there is no server to check anything.

---

## How it stores things

```
public_html/
  api/data/photos.data.php   one entry per photo: guest, table, time, status
  uploads/<event>/*.jpg      the photos themselves
```

The photo list is created on the first visit from `api/data/seed.json`, which is
why the album is never empty when you demo it. Writes are guarded with `flock()`,
so several guests uploading at the same moment can't corrupt it. The file is
`.php` and starts with an exit guard, so even a misconfigured server that serves
it directly returns nothing rather than leaking guest names.

**Re-uploading the site never destroys guest photos** — the photo list is not
part of the zip, and `uploads/` is only ever written to.

**To start a real event with a clean album:** delete `api/data/photos.data.php`
and the contents of `uploads/`. The demo photos come back; delete them from the
admin panel, or empty `api/data/seed.json` to `[]` first.

## Run it locally

```bash
npm run dev
```

The Next.js dev server has no PHP, so the pages render but data calls fail. To
test the real thing locally, build and serve with PHP:

```bash
npm run build
```

```bash
php -S 127.0.0.1:4100 -t out
```

Then open http://127.0.0.1:4100.

## Demo script

A five-minute walkthrough for a wedding hall:

1. **Open `/`** — the pitch: a QR on every table, a live album by the end of the night.
2. **Open `/print/demo`** — the cards the hall would print and place on tables.
3. **Hand them your phone and let them scan a card** — the guest page opens
   pre-tagged with that table. No app, no signup.
4. **They send two or three photos** — real upload progress, then the success state.
5. **Tap "دیدن آلبوم جشن"** — their photos are at the top of the live album.
   Filter by table to show per-table tracking.
6. **Open `/admin`** → the event → hide a photo, reload the gallery to show it's
   gone. Show the per-table QR downloads.

Letting *them* take and send the photo is what sells it. Watching their own face
appear in the album beats any explanation.

## Project structure

```
app/                          pages (static export)
components/
  landing/  gallery/  upload/  guest/  admin/  print/  decor/  site/  ui/
lib/
  api.ts                      fetch wrapper for the PHP backend
  data.ts                     reads and writes (PHP, or demo-store)
  demo-store.ts  mode.ts      the backend-less GitHub Pages build
  admin.ts  image.ts  format.ts  paths.ts  demo-data.ts  types.ts
api/                          the PHP backend, copied into out/ on build
  config.php                  ← the only file you edit
  store.php  photos.php  admin.php
  data/seed.json              starter album
public/fonts/dana/            Dana webfonts
public/demo/                  seeded gallery artwork
scripts/                      demo art, api copier, zip packer, QR card
.github/workflows/deploy.yml  builds and publishes the Pages demo
```

## Notes and limitations

- **The admin password is checked by PHP on the server** and never sent to the
  browser. Moderation actions are re-verified on every request.
- **Anyone with the link can upload.** That is the point — guests must not have
  to sign in. The admin panel is how you remove anything unwanted.
- **The seeded photos are generated artwork**, not stock photography — soft
  bokeh frames produced by `npm run demo-art`. They keep the demo looking right
  on a fresh install. For real photography, drop JPGs into `public/demo/` and
  update the paths in `api/data/seed.json`.
- **Photos are downscaled in the browser** to 2000px before upload — a ~700KB
  phone photo lands as ~200KB. Hall wifi is slow, and at 2000px the gallery
  looks identical.
- **One event per installation.** `api/config.php` holds it. Running a second
  hall means a second copy in another folder. Adding the second slug to
  `generateStaticParams` would need a rebuild.
- Persian text never receives CSS `letter-spacing`; it breaks the joins between
  letters. Hierarchy comes from weight and size instead.
