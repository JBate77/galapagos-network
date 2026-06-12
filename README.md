# galapagos.network

Landing page for the Galápagos Network — a community-first credentialing and
funding pipeline for conservation in the Galápagos Islands.

Plain static site, no build step:

- `index.html` — all content and copy
- `css/style.css` — design (palette, layout, animations)
- `js/main.js` — scroll-reveal animation + signup form stub

## Preview locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000

## Deploy to galapagos.network

Any static host works. Easiest options:

1. **Netlify** — drag this folder onto https://app.netlify.com/drop, then add
   `galapagos.network` as a custom domain and update your DNS as it instructs.
2. **Vercel / Cloudflare Pages / GitHub Pages** — same idea: point them at this
   folder, attach the domain.

## TODO before launch

- The email signup form currently just shows a confirmation locally. Wire it to
  a real service (Formspree, Buttondown, Mailchimp) by replacing the form
  `action` in `index.html` and removing `handleSignup` in `js/main.js`.
- Confirm the contact email in the join section (currently joshua@desci.world).
