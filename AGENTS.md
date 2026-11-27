# BigSticks 2027 development guidelines

## Scope and architecture

- This is an independent project. Do not read from or modify `C:\Projects\Blueprint`.
- Keep the site compatible with free GitHub Pages hosting: static HTML, CSS, JavaScript, and committed assets only.
- Do not add a backend framework, package manager, bundler, or dependencies unless the task explicitly requires one.
- Put optional local Python utilities in `scripts/`; do not make the static site depend on them.

## File conventions

- Keep markup in HTML files, styles in `assets/css/`, and browser logic in `assets/js/`.
- Use relative paths for internal links and assets. Avoid root-relative paths such as `/assets/...` because GitHub Pages project sites use a repository subpath.
- Keep `index.html` as the site entry point.

## Quality expectations

- Use semantic HTML and maintain one clear `h1` per page.
- Preserve keyboard navigation, visible focus states, meaningful labels, and adequate colour contrast.
- Include a responsive viewport tag and test narrow as well as wide layouts.
- Update the title and description metadata when page content changes.
- Prefer small, maintainable changes over premature abstractions.

## Responsive design requirements

- The entire website must be responsive.
- Design from a 1920x1080 desktop reference and support larger resolutions.
- Design from a 1080x1920 portrait mobile reference.
- Use fluid layouts, responsive typography, and viewport-relative sizing rather than fixed screen resolutions.
- Support tablets and intermediate screen sizes.
- Prevent unintended horizontal scrolling.
- Support both mouse scrolling and native mobile touch scrolling.
- Maintain accessibility and performance.
- Use relative asset paths.
- Do not add a traditional header or navigation bar.
- A floating hamburger menu will be introduced later as an overlay, independent of page sections and document flow. Do not implement it yet.

## Verification

- Preview locally with `python -m http.server 8000` from the project root.
- Before handoff, check changed relative links and review the page at desktop and mobile widths.
