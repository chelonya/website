# Costa Rica Sea Turtles Website

Volunteer Association for Environmental Protection - Official Website

## Tech Stack

- **Astro 5** - static site generator (file-based routing)
- **Tailwind CSS 4** - styling, configured in `src/styles/global.css`
- **Vue 3** - only for the interactive cost calculator
- **TypeScript**

## 📦 Installation

```bash
# Install dependencies
npm install
```

## 🛠️ Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
/
├── .github/workflows/deploy.yml   # Builds and deploys to GitHub Pages on push to main
├── public/                        # Copied as-is to the site root
│   ├── images/
│   │   ├── banners/               # Hero image of each page
│   │   ├── content/               # Images used inside page content
│   │   ├── icons/                 # Service icons and contact icons
│   │   ├── logo/                  # Site logo
│   │   └── projects/              # Matapalo and Pacuare photos
│   ├── CNAME                      # Custom domain (www.asvpa.org)
│   ├── .nojekyll
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── layout/                # Nav, HamMenu, LogoNav, Footer, FooterMobile, LanguageSwitcher
│   │   ├── seo/                   # SEO meta tags, StructuredData, FAQSchema
│   │   └── ui/                    # Banner, Card, CostCalculator (Vue)
│   ├── i18n/
│   │   ├── en.ts                  # All English text
│   │   ├── es.ts                  # All Spanish text (same keys as en.ts)
│   │   └── index.ts               # Languages, URL of each page per language, helpers
│   ├── layouts/BaseLayout.astro   # <html>/<head> shell used by every page
│   ├── pages/                     # One file per URL (+ 404 and sitemap.xml)
│   │   └── es/                    # Spanish URLs; each file just re-uses the English page
│   └── styles/global.css          # Tailwind import, theme colors and fonts
├── astro.config.mjs               # Astro configuration
├── tsconfig.json
└── package.json
```

## 🎨 Styling

This project uses Tailwind CSS. The theme (colors, fonts, sizes) lives in the `@theme` block of `src/styles/global.css`:

- `primary`: #0e7490
- `primary-dark`: #0c5f7a
- `esmeralda`: #3b7a7d
- `teal-100`: #157075
- `darkslategray`: #0c6267
- `silver`: #a7bfc7
- `lightblue`: #9bc0c2

## 📄 Pages

| Page | English | Spanish |
| --- | --- | --- |
| Home | `/` | `/es/` |
| About Us | `/about-us` | `/es/nosotros` |
| Volunteer Services | `/services` | `/es/servicios` |
| Conservation Projects | `/projects` | `/es/proyectos` |
| What To Expect | `/what-to-expect` | `/es/que-esperar` |
| FAQ | `/faq` | `/es/preguntas-frecuentes` |
| Registration | `/register` | `/es/registrarse` |

## 🌍 Translations

The site is in English (default) and Spanish. Pages contain no text of their own: they read it from `src/i18n/en.ts` or `src/i18n/es.ts` depending on the URL (`/es/...` is Spanish).

- **Change a text:** edit the same key in `en.ts` and `es.ts`.
- **Add a text:** add the key to both files, then use it in the page as `{t.section.key}`.
- **Add a page:** create `src/pages/my-page.astro`, add its English and Spanish URL to `routes` in `src/i18n/index.ts`, and create `src/pages/es/<spanish-url>.astro` by copying one of the files in that folder.
- **Link to a page:** use `pagePath('about', lang)` instead of writing the URL, so the link stays in the visitor's language.

## 🌐 Deployment

Every push to `main` is built and published to GitHub Pages by `.github/workflows/deploy.yml`, served at https://www.asvpa.org.

```bash
npm run build
```

The built files will be in the `dist/` directory.
