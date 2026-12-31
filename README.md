# Mohammed Sharif — Portfolio (Final)

A responsive, editorial-style personal portfolio for GitHub Pages. The visual direction is restrained: dark charcoal, muted olive/neon-lime accents, subtle film grain, strong typography and quiet motion.

## Files
- `index.html` — complete homepage and content
- `styles.css` — responsive styling and visual details
- `script.js` — navigation, scroll progress, reveal transitions and contact links
- `assets/sharif-portrait.png` — portrait image

## Preview locally
Open `index.html` in a browser, or run this from the project folder:
```powershell
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Before publishing
Open `script.js` and add your actual email and LinkedIn URL in the `CONTACT` object. GitHub is already linked to `https://github.com/BrainyTweaks`.

Review the project descriptions, tools and research statements to ensure they accurately reflect your current work.

## Update your existing GitHub Pages site
Copy the contents of this folder into your existing `mohammed-sharif-portfolio` folder, replacing the old files. Keep `assets` next to `index.html`.

Then run:
```powershell
git add .
git commit -m "Final portfolio redesign"
git push
```
Your existing GitHub Pages URL remains:
https://brainytweaks.github.io

No framework, build step, animation library or backend is required. Google Fonts are loaded online; system font fallbacks are included. The site respects reduced-motion settings.
