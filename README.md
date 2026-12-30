# Mohammed Sharif — Research & Engineering Portfolio

A responsive, static personal portfolio built with HTML, CSS and vanilla JavaScript. Designed for GitHub Pages.

## Files
- `index.html` — page structure and content
- `styles.css` — responsive dark editorial design
- `script.js` — mobile navigation, reveal animations and contact links
- `assets/sharif-portrait.png` — homepage portrait

## Preview locally
Open `index.html` in a browser. For a local development server, run:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Before publishing
1. Open `script.js`.
2. Add your email, LinkedIn URL and GitHub URL to the `CONTACT` object.
3. Check the wording of project descriptions and update any details that have changed.
4. Add a PDF CV if you want a résumé link. The current version intentionally does not invent one.

## Publish with GitHub Pages
1. Create a GitHub repository named `yourusername.github.io` (or any repository name).
2. Upload the contents of this folder to the repository root. Keep `index.html` at the root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site. The URL will be shown in the Pages settings.

For a repository named `yourusername.github.io`, the site URL is usually `https://yourusername.github.io/`. For another repository name, it is usually `https://yourusername.github.io/repository-name/`.

## Notes
- The site uses Google Fonts when online and falls back to system fonts when offline.
- No framework, build step, paid service or backend is required.
- The contact links show reminders until you add your real details in `script.js`.
