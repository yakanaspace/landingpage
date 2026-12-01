# Contributing to Yakana Space

Thank you for your interest in contributing to **Yakana Space**! We welcome developers, designers, scientists, educators, and science communicators who want to help make scientific outreach more open, verifiable, and accessible.

## Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](./CODE_OF_CONDUCT.md).

## How to Contribute

### 1. Reporting Issues & Proposing Ideas

* Check existing issues before opening a new one to avoid duplicates.
* For bugs, include browser/viewport details and clear steps to reproduce.
* For feature or content proposals, describe the problem you want to solve and how it aligns with our [Roadmap](./ROADMAP.md).

### 2. Local Development Setup

This repository uses static HTML (`index.html`, `roadmap.html`, `404.html`), shared scripts (`shared.js`), and a prebuilt Tailwind CSS stylesheet (`styles.css`).

1. Fork the repository and clone your fork:

   ```bash
   git clone https://github.com/<your-username>/landingpage.git
   cd landingpage
   ```

2. Create a descriptive branch from `main`:

   ```bash
   git checkout -b feat/your-improvement
   ```

3. Preview locally with any static server:

   ```bash
   python3 -m http.server 8000
   ```

4. If you add or modify Tailwind utility classes in the HTML or JS templates, rebuild `styles.css` with Tailwind CSS v3:

   ```bash
   tailwindcss -i ./src/input.css -o ./styles.css --minify
   ```

### 3. Style & Quality Guidelines

* Keep all user-facing copy bilingual (**Spanish and English**) with matching `data-i18n` keys.
* Preserve consistent layout width (`max-w-6xl`), header/footer structure, and accessibility (`focus-visible` states, semantic landmarks, `prefers-reduced-motion`).
* Keep the Cloudflare Web Analytics snippet intact across HTML pages.
* Ensure `ROADMAP.md`, `index.html`, and `roadmap.html` remain synchronized whenever phases or milestones change.

### 4. Submitting a Pull Request

1. Use clear commit messages (e.g., `feat: ...`, `fix: ...`, `docs: ...`).
2. Test all pages (`index.html`, `roadmap.html`, `404.html`) on desktop and mobile viewports and in both languages (`ES` / `EN`).
3. Open a Pull Request against `main` summarizing the changes and linking any related issues.

## License

All contributions to this repository are licensed under the **GNU General Public License v3.0 (GPL-3.0)**. See [LICENSE](./LICENSE) for details.
