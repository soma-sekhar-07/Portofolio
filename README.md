# Soma Sekhar Annavarapu | Developer Portfolio

Static portfolio site: plain HTML, CSS and JavaScript. No build step, no dependencies (Google Fonts only).

## Structure
```
index.html        all content and sections
css/styles.css    design tokens (top of file), layout, components
js/main.js        typing effects, nav, reveal, back-to-top, contact form
assets/favicon.svg
```

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Deploy
- **GitHub Pages:** push this folder to a repo, then Settings > Pages > deploy from the `main` branch root.
- **Vercel / Netlify:** import the repo; no build command, output directory is the root.

## Contact form
Out of the box the form opens the visitor's email app (mailto). Nothing is sent and no success message is faked.
To receive messages directly, create a free form endpoint (for example at formspree.io) and set it in `index.html`:
`<form id="contact-form" data-endpoint="https://formspree.io/f/your-id">`

## Updating content
- **Skills:** copy a `<li class="tech">` into the right group in the Technical Arsenal section.
- **Projects:** duplicate the `<article class="project">` block.
- **Experience, Certifications, Achievements:** three hidden sections exist in `index.html`. Remove `hidden`, add entries to the `<ul class="item-list">`, and add a nav link.
- **Colors:** edit the variables at the top of `css/styles.css`.
