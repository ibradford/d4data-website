# D4 Data Website

Professional one-page responsive website for D4 Data, built with plain HTML, CSS, and JavaScript.

## Files

- `index.html` - Page structure, SEO metadata, Netlify-ready contact form
- `style.css` - Responsive styling, brand colors, dashboard and chart motifs
- `script.js` - Mobile navigation and logo fallback behavior
- `assets/d4-logo.png` - Optional logo asset path used by the site

## Local Preview

Open `index.html` directly in a browser, or serve the folder with any static server.

```bash
npx serve .
```

## Deploying to Netlify

1. Create a new Netlify site from this folder or connect the repository.
2. Use no build command.
3. Use `/` as the publish directory.
4. Netlify will detect the contact form because `index.html` includes `data-netlify="true"`.

## Logo

The header references `assets/d4-logo.png`. If the image is missing, the site automatically shows a styled `D4` fallback mark.
