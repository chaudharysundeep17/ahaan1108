# Kuldeep Pharmacy – Informative Website

Informative website for **Kuldeep Pharmacy**, wholesale distributorship in Bareilly, Uttar Pradesh. Built with [Astro](https://astro.build), bilingual (English + Hindi), ready to deploy on [Netlify](https://netlify.com).

## Features

- **Astro** static site, fast and SEO-friendly
- **Bilingual**: English and Hindi (language switcher in header)
- **Pages**: Home, About Us, Products, Why Choose Us, Contact, Become a Partner
- **Theme**: Blue and green accents on white background
- **Netlify**: Redirect from `/` to `/en/`, publish from `dist/`

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run locally:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview production build:
   ```bash
   npm run preview
   ```

## Deploy on Netlify

1. Push this repo to Git (GitHub/GitLab).
2. In Netlify: **New site from Git** → choose repo.
3. Build settings (usually auto-detected):
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Deploy. Root `/` will redirect to `/en/`.

## Project structure

- `src/pages/[lang]/` – Pages for each language (`en`, `hi`)
- `src/components/` – Header, Footer
- `src/layouts/` – BaseLayout (with nav and footer)
- `src/i18n/` – English and Hindi copy
- `src/styles/global.css` – Global styles (blue, green, white)
- `netlify.toml` – Netlify redirects and build config

## Contact placeholders

Replace in `src/i18n/en.ts` and `src/i18n/hi.ts`:

- `contact.address` – Full address in Bareilly
- `contact.phone` – Business phone
- `contact.email` – Business email

For a working contact form, add a serverless function or third-party form service (e.g. Netlify Forms, Formspree) and wire the form `action` to it.
