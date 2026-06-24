# Edgar Patino — Portfolio

Personal portfolio site. Single-page React app with a dark/light theme, scroll
animations, and a ⌘K command palette. Live at
**https://edgarpatino3013.github.io/**.

## Tech stack

- **React 18** + **Vite** (build)
- **Tailwind CSS** with CSS-variable theme tokens (`darkMode: 'class'`)
- **Framer Motion** — scroll reveals, hero animation, micro-interactions
- **cmdk** — command palette (`⌘K` / `Ctrl+K`)
- **react-icons** — tech + social icons
- Deployed via **GitHub Actions** to GitHub Pages

## Develop

```bash
npm install
npm run dev        # local dev server
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## Editing content

All content lives in `src/data/` — components just render it:

| File | What it controls |
| --- | --- |
| `site.js` | Name, role, tagline, **email**, resume URL, social links, contact-form endpoint |
| `navigation.js` | Navbar links + command-palette jump targets |
| `skills.js` | Skills grid (grouped by category) |
| `projects.js` | Project cards (title, description, tech, links) |
| `experience.js` | Experience/education timeline |

### Still TODO (placeholders to replace)

- **`src/data/site.js`** — real email, LinkedIn URL, and a Formspree/Web3Forms
  `formspreeEndpoint` (sign up free). Without an endpoint the contact form falls
  back to a `mailto:` link.
- **`src/data/projects.js`** / **`experience.js`** — real content (currently
  placeholder).
- **`public/resume.pdf`** — drop your résumé here so the "Resume" buttons work.

## Assets

Optimized images and icons are generated from
`src/assets/images/Edgar_Patino_Headshot.png`:

```bash
npm run generate-assets
```

This produces the WebP/PNG headshot, favicon, apple-touch-icon, and OG image.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and
deploys to GitHub Pages.

**One-time setup:** in the repo, go to **Settings → Pages → Source** and select
**"GitHub Actions"**.
