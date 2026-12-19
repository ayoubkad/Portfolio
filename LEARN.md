# LEARN

## Overview
- Portfolio site lives in `portfolio/`: React + Vite + Tailwind, sections wired in `src/App.jsx` with components like `Hero`, `About`, `TechStack`, `Projects`, and `Contact`.
- Contact form posts to `/api/contact`. It stays hidden until Resend or Formspree env vars are set on the server (see below), and visitors are pointed at the direct email channel instead.
- Repo also contains a C/ncurses snake game (`src/main.c`) built via CMake; `build/` holds generated artifacts.

## Prerequisites
- Node.js 18+ and npm (Vite 5 requires current LTS or newer).
- A Resend API key (recommended) or a Formspree form id, set as server env vars, if you want the on-site contact form to deliver mail.
- (Optional) C toolchain: CMake 3.16+, `ncurses` dev headers (e.g., `brew install ncurses` on macOS) to rebuild the snake game.

## Quickstart (portfolio site)
```bash
cd portfolio
npm install
npm run dev
```
The dev server prints a local URL (default `http://localhost:5173`) and auto-reloads on changes.

## Environment (contact form)

Copy the example file if you want to try delivery locally:

```bash
cd portfolio
cp .env.example .env
```

`/api/contact` reads **server** env vars. Do not prefix them with `VITE_` — they must not be bundled into the browser.

Set **one** option in `.env` for local `npm run dev` / `npm run preview`, and the same keys in the Vercel project (Production, and Preview if preview URLs should send mail):

**Option A — Resend (preferred)**

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | yes | Resend API key |
| `CONTACT_FROM_EMAIL` | yes | Sender on a domain verified in Resend, e.g. `Ayoub Kaddioui <contact@ayoubkaddioui.dev>` |
| `CONTACT_TO_EMAIL` | no | Inbox that receives messages. Defaults to `contact@ayoubkaddioui.dev` |

**Option B — Formspree** (used only when Resend is not fully configured)

| Variable | Required | Purpose |
| --- | --- | --- |
| `FORMSPREE_FORM_ID` | yes | Form id, or the full `https://formspree.io/f/<id>` URL |

If neither option is complete, `GET /api/contact` returns `{ "configured": false }` and the page does not render the form. Restart the dev server after editing `.env`.

## Project Layout (portfolio/)
- `src/App.jsx`: mounts the page sections (hero, about, experience, stack, projects, contact) and the scroll reveal observer.
- `src/components/Contact.jsx`: validation, honeypot, and the form. It only renders the fields after `/api/contact` reports that delivery is configured.
- `api/contact.js` and `server/contact.js`: Vercel serverless handler. Resend or Formspree, shared with the Vite dev server.
- `src/components/*`: hero/about/stack/projects/footer + scroll-to-top.
- `index.css` + `tailwind.config.js`: global styles and design tokens.
- `public/`: static assets (favicons, CV, Open Graph image). `CV_final_DevOps.pdf` is the public English CV URL. `CV_fr.pdf` is filled in by the CV sync workflow.

## NPM Scripts
```bash
npm run dev      # start Vite dev server
npm run build    # production build to dist/
npm run preview  # serve the built app locally
```

## Deployment Notes
- Vercel/Netlify both work: build command `npm run build`, output dir `dist`.
- Set the contact env vars in the Vercel project. Until they are set, the form stays hidden and the direct email channel is shown. Vercel Web Analytics is recorded by `@vercel/analytics` `inject()` on the homepage and by `/_vercel/insights/script.js` on the static legal pages.

### SmartTijara legal pages

- `/privacy`, `/terms`, and `/data-deletion` are public HTML entry points built by Vite. Their content and metadata are available without JavaScript or authentication.
- Shared legal-page styling imports the existing portfolio typography and styles from `src/index.css`. The homepage components are unchanged.
- The current live site uses Vercel. Confirm the Vercel project's Root Directory is `portfolio`, where `vercel.json` supplies the three exact-path rewrites. Build with `npm run build` and publish `dist`.
- Vite development and preview mirror these rewrites. For another static host, serve each exact route from its corresponding `dist/<route>/index.html`, preserving the `/assets/` paths; configure a rewrite if the host would otherwise redirect or return 404.
- After redeploying, check each exact HTTPS URL without cookies, authorization headers, or redirect following. Expect HTTP 200 with its legal title and content, then check the styles and cross-links in a private browser window.
- Contact email: `contact@ayoubkaddioui.dev`. No in-app deletion feature is claimed by these pages.

## CV sync from `ayoubkad/CVs`

Ayoub edits LaTeX CVs in the private repository `ayoubkad/CVs` (`main_en.pdf` English, `main_fr.pdf` French). This portfolio publishes them without a manual copy:

| Source file | Published URL |
| --- | --- |
| `main_en.pdf` | `https://ayoubkaddioui.dev/CV_final_DevOps.pdf` (existing links keep working) |
| `main_fr.pdf` | `https://ayoubkaddioui.dev/CV_fr.pdf` |

Workflow in this repo: `.github/workflows/sync-cv.yml`. It runs on `repository_dispatch` (`cv-updated`), `workflow_dispatch`, and every day at 06:15 UTC. When a PDF changes it commits to `main`, which redeploys the Vercel project. The PDFs are cached for one hour (`must-revalidate`) so a new deploy is picked up without a year-long browser cache.

### The one fine-grained PAT

Create a single fine-grained personal access token at [github.com/settings/personal-access-tokens/new](https://github.com/settings/personal-access-tokens/new):

- Resource owner: `ayoubkad`
- Repository access: only these two repositories
  - `ayoubkad/CVs` — **Contents: Read-only** (download the PDFs)
  - `ayoubkad/Portfolio` — **Contents: Read and write** (GitHub requires write to send `repository_dispatch`)
- Account permissions: none
- Expiration: 1 year, then rotate the same secret in both repositories

Store that **one** token value as an Actions secret named `CV_SYNC_TOKEN` in **both** repositories:

1. `ayoubkad/Portfolio` → Settings → Secrets and variables → Actions → `CV_SYNC_TOKEN`
2. `ayoubkad/CVs` → Settings → Secrets and variables → Actions → `CV_SYNC_TOKEN` (same value)

No other secret is required for CV sync. The portfolio workflow pushes the commit with the built-in `GITHUB_TOKEN`.

### Companion trigger in `ayoubkad/CVs`

Copy `.github/cv-sync-trigger.yml` from this repository into the private CV repo as:

```text
.github/workflows/notify-portfolio.yml
```

A push to `main` that changes `main_en.pdf` or `main_fr.pdf` then dispatches `cv-updated` here. Until that file is in place, use Actions → “Sync CV from ayoubkad/CVs” → Run workflow, or wait for the daily schedule.

If `main` is protected, allow GitHub Actions to push to it (or the sync commit will be rejected). The job warns and exits cleanly when `CV_SYNC_TOKEN` is missing, and fails if the token is set but the download is not a PDF.

## Troubleshooting
- **Contact form is not on the page**: delivery is not configured. Set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL`, or `FORMSPREE_FORM_ID`, in Vercel (and in `portfolio/.env` for local dev). Restart the dev server. Confirm `GET /api/contact` returns `{ "configured": true }`.
- **Emails not received**: for Resend, the from-address domain must be verified. For Formspree, confirm the form id and that the form is active. The API returns a generic failure to the visitor and logs `Contact delivery failed` with the provider status.
- **CV did not update**: confirm `CV_SYNC_TOKEN` is set on this repo, then run the “Sync CV from ayoubkad/CVs” workflow. For instant updates, the companion workflow must be on `ayoubkad/CVs` with the same secret.
- **Tailwind classes missing in build**: ensure JSX uses className strings (not dynamic names) so JIT can tree-shake correctly.

## Snake Game (C/ncurses)
The C target is separate from the Vite app.
```bash
cmake -S . -B build
cmake --build build
./build/snake
```
Controls: arrows or WASD to move, `q` to quit. If linking fails, install `ncurses` dev headers and clear/recreate `build/`.
