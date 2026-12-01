# Yakana Space — Landing Page

> **Democratizing access to scientific outreach.**

This repository contains the official website for **Yakana Space**, a decentralized, open-source platform designed to connect science communicators, research institutions, and communities through interactive regional maps, live event calendars, AI-powered indexing, and collaborative peer validation.

## ✨ Why *Yakana*?

In Andean astronomy, the **Yakana** is the great dark-cloud constellation of the celestial llama walking along the Milky Way river (*Mayu*), with two bright stars shining as her eyes: Alpha and Beta Centauri (*Llamacñawin*).

Just as Andean observers learned to read the dark spaces between the stars to navigate, **Yakana Space** brings structure and visibility to fragmented scientific outreach—bridging ancestral curiosity with open technology and artificial intelligence.

## 🧩 Site Pages & Features

* **Minimalist Astronomical Design:** Dark-mode aesthetic inspired by star charts, featuring an astronomical coordinate grid, Milky Way (*Mayu*) glow, astrolabe arcs, and inline SVG illustrations of the Yakana and Uña Yakana constellations.
* **Bilingual Support (ES / EN):** Instant client-side language switcher (`shared.js`) with automatic browser language detection and `localStorage` persistence across pages.
* **Pages Included:**
  * **`index.html`:** Landing page featuring the Hero, **Ecosystem (`#ecosistema`)** 4-pillar overview, **The Yakana (`#origen`)**, **Peer Validation (`#validacion`)** 4-step workflow + validated script preview, **Roadmap Preview (`#roadmap`)**, and **Open Source (`#opensource`)** call to action.
  * **`roadmap.html`:** Interactive 5-phase constellation timeline with progress metrics, status filtering, and expand/collapse controls synchronized with `ROADMAP.md`.
  * **`404.html`:** Custom astronomical error page with interactive RA/DEC/GAL telemetry and navigation back to home and the roadmap.
* **Production-Ready Assets:** Precompiled static `styles.css` (Tailwind CSS), custom `favicon.svg`, `og-image.jpg`, `robots.txt`, `sitemap.xml`, and privacy-first Cloudflare Web Analytics.

## 🛠️ Tech Stack

* Semantic **HTML5**
* **Tailwind CSS** (precompiled into `styles.css` from `src/input.css` and `tailwind.config.js`)
* **Vanilla JavaScript** (`shared.js` + per-page modules) for persistent ES/EN localization, navigation, and roadmap filtering
* **Inline SVG** for brand marks and astronomical illustrations
* **Google Fonts:** `Space Grotesk`, `Inter`, and `JetBrains Mono`
* **Cloudflare Workers Static Assets** (`wrangler.jsonc` + `.assetsignore`)

## 🚀 Getting Started & Deployment

### Local Preview

1. Clone the repository:

   ```bash
   git clone https://github.com/yakanaspace/landingpage.git
   cd landingpage
   ```

2. Run a lightweight local static server:

   ```bash
   python3 -m http.server 8000
   # or
   npx serve .
   ```

3. *(Optional)* If you edit Tailwind utility classes, rebuild `styles.css` using Tailwind CSS v3:

   ```bash
   tailwindcss -i ./src/input.css -o ./styles.css --minify
   ```

### Cloudflare Deployment

Static assets are configured in `wrangler.jsonc` (`assets.directory: "./"`, `not_found_handling: "404-page"`). Repository docs, build config, and source styles are excluded from public serving via `.assetsignore`.

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](./CONTRIBUTING.md) and [Code of Conduct](./CODE_OF_CONDUCT.md) before opening a Pull Request.

1. Fork the repository.
2. Create a feature branch (`git checkout -b feat/your-improvement`).
3. Commit your changes (`git commit -m "feat: describe your improvement"`).
4. Push to your branch (`git push origin feat/your-improvement`) and open a **Pull Request**.

## 🌐 Official Links

* **Website:** [yakana.space](https://yakana.space)
* **GitHub:** [github.com/yakanaspace](https://github.com/yakanaspace)
* **Instagram:** [@yakana.space](https://www.instagram.com/yakana.space)

## 📄 License

This project is licensed under the **GNU General Public License v3.0 (Version 3, 29 June 2007)**.

See the [LICENSE](./LICENSE) file in this repository or visit [gnu.org/licenses/gpl-3.0](https://www.gnu.org/licenses/gpl-3.0.en.html) for the full license text.
