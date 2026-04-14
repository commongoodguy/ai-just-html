# AI? Just HTML.

> Do you need AI to build a website? No.
>
> Does AI make it ridiculously fast? Yes.
>

A production-ready HTML + Bootstrap 5 starter built for AI-assisted development. No build tools, no installs, no framework to learn. Drop it in front of an AI and describe what you want — the codebase is intentionally simple so every change lands cleanly and nothing breaks in mysterious ways.

## Quick start

1. Clone or download this repo
2. Open it in [Claude Code](https://claude.ai/code), Cursor, Copilot, Antigravity or any AI-assisted editor
3. Describe what you want in the prompt (see prompt examples below)
4. Preview by opening `index.html` directly in a browser

No terminal. No `npm install`. No build step. Deploy when ready.

## What's included

| File | Purpose |
|---|---|
| `index.html` | Homepage with hero, features, and CTA |
| `about.html` | Story/bio, values, and team section |
| `contact.html` | Formspree-powered contact form |
| `css/style.css` | Brand variables and Bootstrap overrides |
| `js/main.js` | Active nav state and smooth scroll |

## Prompting guide

This project is structured so AI can make changes confidently without side effects. Plain HTML with Bootstrap utility classes is about as unambiguous as code gets. Just describe the outcome you want.

### Branding

```
Change the brand colour to #e63946 across the whole site.
```

```
Rename "Site Name" to "Acme Co" everywhere — nav, footer, page titles.
```

```
Set the body font to Georgia with a system-serif fallback.
```

### Content

```
Rewrite the homepage hero headline and subheading for a freelance UX designer
who works with early-stage startups.
```

```
Replace the three placeholder values on about.html with: speed, transparency,
and craft. Write one short paragraph for each.
```

```
Add a fourth team member card to about.html named "Sara Okonkwo, Head of Growth".
```

### Pages and sections

```
Add a pricing page (pricing.html) with three tiers: Free, Pro, and Enterprise.
Use the same header and footer as the other pages.
```

```
Add a testimonials section to index.html between the features section and the CTA.
Three quotes, two-column on desktop, stacked on mobile.
```

```
Remove the team section from about.html — keep everything else.
```

### Forms

```
My Formspree form ID is abcd1234. Wire up the contact form action URL.
```

```
Add a budget range dropdown to the contact form with options: Under $5k,
$5k–$20k, $20k+, Not sure.
```

### Images

```
Replace the hero placeholder div on index.html with an img tag pointing to
img/hero.webp. Alt text: "Team collaborating around a whiteboard".
```

### Layout and style

```
Make the navbar sticky so it stays visible when scrolling.
```

```
Add a thin coloured top border (4px, brand colour) to each feature card on
index.html.
```

```
Increase the footer to two columns on desktop: left side has the copyright,
right side has nav links plus three social icon links for Twitter, LinkedIn,
and GitHub.
```

## Deploying

Upload the files to any static host:

- **Netlify** — drag and drop the folder at netlify.com/drop
- **GitHub Pages** — push the repo, enable Pages in repository settings
- **Cloudflare Pages** — connect the repo, leave build command empty
- **Shared hosting** — upload via FTP

No server. No database. No environment variables.

## Stack

Bootstrap `5.3.3` · Bootstrap Icons `1.11.3` · Vanilla JS · System fonts

CDN versions are pinned. Ask your AI to upgrade them deliberately, not automatically.
