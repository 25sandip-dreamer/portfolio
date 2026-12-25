# Sandip · AI/ML portfolio

Static Astro 5 site with Tailwind CSS 4, TypeScript, Markdown, Lucide icons and locally bundled fonts. No server or API keys required.

## Local development

Use Node 22.12+ or Node 24 and npm. From the directory containing package.json, run

```sh
npm ci
npm run dev
```

Open the URL printed by Astro. Run `npm run check` for type checks, `npm run build` to generate `dist/`, then `npm run preview` to serve that directory. Changes to static content require a new build and deployment.

## File tree

```text
portfolio/
├── .gitignore
├── README.md
├── astro.config.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
├── public/
│   ├── knot.webp
│   ├── mark.svg
│   ├── project-0.webp
│   ├── project-1.webp
│   ├── project-2.webp
│   ├── project-3.webp
│   └── resume.pdf
└── src/
    ├── components/
    │   ├── Layout.astro
    │   ├── Posts.astro
    │   └── ProjectLinks.astro
    ├── content/blog/
    │   └── evaluating-forgery-masks.md
    ├── data/
    │   ├── profile.ts
    │   ├── projects.ts
    │   └── status.json
    ├── pages/
    │   ├── blog/
    │   │   ├── [id].astro
    │   │   └── index.astro
    │   ├── projects/
    │   │   └── [slug].astro
    │   ├── index.astro
    │   ├── robots.txt.ts
    │   ├── rss.xml.ts
    │   └── sitemap.xml.ts
    ├── content.config.ts
    ├── styles.css
    └── utils.ts
```

## Before publishing

- [ ] Edit `src/data/profile.ts`. Verify the bio and tagline, add spoken languages, replace the bracketed skill examples, enter a plain email address and full HTTPS social URLs. Add optional social accounts to the same object. Empty contact links stay inactive.
- [ ] Add a square portrait to public and set photo to its path, for example `/sandip.webp`. Replace `public/resume.pdf` with your final résumé. The included draft contains placeholders.
- [ ] Replace the generated project illustrations with approved images and update alt text. Check the framing on mobile. The first image also supplies the default social preview in Layout.astro.
- [ ] Complete every project, including your role, tools, demo and GitHub URLs, and verified results. Search for square-bracket prompts. Remove unsupported claims.
- [ ] Review the sample article and dates. Confirm current availability and set the production site URL.

## Editing

**Status.** Change only `src/data/status.json`. The fields are status, description and updated (YYYY-MM-DD). The date is entered manually. The hero availability badge is separate static profile copy.

**Projects.** Duplicate an object in `src/data/projects.ts`, assign a unique lowercase hyphenated slug and edit its fields. Order controls the grid. Put artwork in public and reference it with a leading slash. Cards accept browser-readable images including animated GIFs. Add tools, results, role, github, demo and embed after the pending spread to override defaults. Use a provider-approved iframe URL for embed and a normal destination for demo. Empty URLs leave the buttons inactive. The detail page and sitemap are generated automatically.

**Research.** Add objects with title, venue and url to papers in profile.ts. An empty array hides the section and navigation link.

**Blog.** Add a file such as `src/content/blog/my-post.md`. Use this front matter and then write Markdown.

```yaml
---
title: "My post"
description: "A short summary."
date: 2026-01-01
tags: [Vision, Python]
---
```

The filename becomes the slug. Fenced code with a language name gets Shiki highlighting. Newest dates come first. The home page shows up to three posts. Reading time uses 200 words per minute. Every file is published, including future-dated posts. RSS is at /rss.xml.

**Appearance.** Edit the theme variables at the top of src/styles.css. Set --accent and its readable text tint --ink for both modes. Replace the two Fontsource imports in the font-face rules and adjust the body family and --mono to switch fonts. The browser stores the choice in localStorage under theme.

## Deploy for free

Commit the portfolio folder contents including the lockfile to a Git repository. Choose one host and connect the repository. Set the root directory to the folder containing package.json.

- **Vercel** — Import the repository as an Astro project. Use the build command `npm run build` and output directory `dist`. Deploy on Hobby for eligible personal use.
- **Netlify** — Import an existing project from Git. Choose `npm run build` and publish directory `dist` on the free plan.
- **GitHub Pages** — Use a root site repository named USERNAME.github.io or a custom domain served at the root. Under Settings → Pages select GitHub Actions. Choose the Astro workflow using withastro/action and actions/deploy-pages. Commit the workflow. Root-relative links assume the site is served at /, so a project subdirectory would require changes.

Set the build environment variable SITE_URL to the final origin, including https and no path, or change the example.com fallback in astro.config.mjs. For GitHub Actions, set it in the workflow's build environment. Redeploy after the host assigns a domain. Verify canonical links, /robots.txt, /sitemap.xml, /rss.xml, résumé download, contact links and embeds on the live domain. Run Lighthouse again after replacing media.
