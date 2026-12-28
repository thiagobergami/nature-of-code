# The Nature of Code sketches

Interactive p5.js sketches based on Daniel Shiffman’s [The Nature of Code](https://natureofcode.com/). Use the sidebar on the [project site](https://thiagobergami.github.io/nature-of-code/) to browse the chapters.

## Chapters

- [Chapter 0 · Randomness](01-random-dsitribution/index.html) includes acceptance–rejection sampling, random walkers, a Gaussian distribution, and Perlin noise sketches for motion, color, and animated 3D terrain.

Shared code lives in [`lib/`](lib/). The [`Terrain` class](lib/terrain.js) calculates and draws a noise-based height grid for p5.js WebGL sketches.

## Preview locally

Run the static server from the repository root with Node.js and npm, then visit [127.0.0.1:8000](http://127.0.0.1:8000/).

```sh
npx http-server . -a 127.0.0.1 -p 8000 -c-1
```

## Add a chapter

1. Create a chapter folder with its own `index.html` and sketch scripts.
2. Copy a chapter link in the navigation list in the [root `index.html`](index.html). Update its relative path, book chapter number, and title. Keep `target="chapter-view"` so the chapter opens beside the sidebar.
3. Add the chapter to this README and preview it using the sidebar.

## GitHub Pages

The site publishes from the root of `main`. In the repository’s **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, and save. GitHub Pages publishes later updates when they reach `main`. [GitHub Pages publishing docs](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
