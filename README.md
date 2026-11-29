# BigSticks 2027

A small, static website starter for BigSticks 2027. It uses plain HTML, CSS, and JavaScript, so it can be hosted directly on GitHub Pages without a build step or dependencies.

## Project structure

```
.
├── assets/
│   ├── css/       # Site styles
│   ├── images/    # Image and other visual assets
│   └── js/        # Browser JavaScript
├── scripts/       # Optional Python development or maintenance scripts
├── index.html     # Homepage
├── .nojekyll      # Disables GitHub Pages' Jekyll processing
└── AGENTS.md      # Guidance for future development sessions
```

## Local development

This project needs no package installation. From the project root, run:

```powershell
python -m http.server 8000
```

Or for local mobile run
```powershell
py -m http.server 8000 --bind 0.0.0.0
```

Then open [http://localhost:8000](http://localhost:8000) in a browser. Stop the server with `Ctrl+C`.

## Deployment to GitHub Pages

When ready, create a GitHub repository and push this project to its publishing branch (commonly `main`). In GitHub, open **Settings → Pages**, choose **Deploy from a branch**, then select that branch and the repository root (`/`). GitHub Pages will serve `index.html` directly.

All site asset references are relative, so the site works at a GitHub Pages project URL such as `https://username.github.io/repository-name/`.

## Future development

Keep browser-facing code dependency-free unless a concrete need emerges. Python scripts may be added under `scripts/` for local tooling. A backend can be integrated later without changing the static site's basic structure.
