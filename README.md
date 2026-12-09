# roystan-passanha.github.io

Source for my portfolio site: **https://roystan-passanha.github.io**

Built with React and Vite. The hero picture is an SVG drawn in [`src/Scene.jsx`](src/Scene.jsx) and moved with CSS, so the page loads no animation library.

Every push to `main` builds the site and deploys it to GitHub Pages through [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

```sh
npm install
npm run dev      # local preview
npm run build    # production build in dist/
```

Content lives in [`src/data.js`](src/data.js), so updating tools, projects or experience doesn't touch layout code.
