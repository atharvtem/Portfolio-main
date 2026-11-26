# Atharv Tembhurnikar — Portfolio

A responsive, buildless portfolio using HTML, CSS, and vanilla JavaScript. The design uses Maryland-inspired red, gold, black, and white. The existing Vercel deployment can continue serving the repository root without a build command.

## Local preview

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open http://127.0.0.1:4173. No package installation is required.

## Editing

- `index.html`: visible content, projects, experience, education, and contact form.
- `Styles.css`: responsive layout, visual design, and reduced-motion support. Filename casing matters on hosting platforms.
- `Script.js`: project filters and details, workflow explorer, mobile navigation, and contact submission.
- `assets/atharv.jpg`: optimized portrait supplied by Atharv.
- `resume.pdf`: exact copy of the updated resume supplied in November 2026.

When changing a project, update its card in `index.html` and corresponding detail entry in `Script.js`. Update the workflow descriptions too if applicable. Project metrics are taken from the supplied resume, with evaluation context preserved where provided. The workflow explorer is explanatory and does not call an AI service.

## Contact

The form retains the original Formspree endpoint: `https://formspree.io/f/mbjndewy`. It supports native submission without JavaScript. With JavaScript, it displays pending, success, and failure states; keeps the message on failure; uses the visitor’s email as the reply-to address; prevents repeat submissions while pending; and times out after 20 seconds. A direct `mailto:` link is also available.

Inbox delivery depends on the existing Formspree account configuration and quota. No live test message was sent during development.

## Deployment

Production URL: https://attem.vercel.app/. Canonical, Open Graph, and sitemap URLs use this domain. If it changes, update `index.html`, `robots.txt`, and `sitemap.xml` together.

For this static repository, Vercel settings should use Framework Preset **Other**, no build command, and the repository root as the output directory. Keep the existing project and domain. Dashboard settings have not been inspected or modified.

Changes are local until committed and deployed through the existing hosting workflow. No new hosting service or backend is needed. Google Fonts is the only remote visual dependency; system fonts provide a fallback. Historical pages and unused assets remain in the repository for reference and are not linked from the redesigned homepage.

## Future extension

A chatbot can be added later using a server-side API endpoint, grounded in the portfolio and resume. Keep provider API keys on the server, never in the browser. The current site does not require API keys or a paid AI service.

## University logo sources

Official images are stored locally and displayed without recoloring or redrawing:

- University of Maryland: https://brand.umd.edu/visual-identity/logos (primary horizontal logo).
- Savitribai Phule Pune University: https://bsw.unipune.ac.in/Logos.html (University Logo).

The publication links were supplied by Atharv. IEEE’s automated access challenge prevented independent verification of the paper metadata; the site uses the project names rather than asserting unverified paper titles.
