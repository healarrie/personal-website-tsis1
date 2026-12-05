# Batyr Zaken — Personal Portfolio Website (TSIS #01)

A responsive, three-language (Kazakh, Russian, English) personal portfolio built using semantic HTML5, modern CSS3, and vanilla JavaScript for the Software Engineering course at KBTU.

## Live Demo
- **Public URL:** https://24b031806.freedev.app

## Features
- **Multilingual Support (`ҚАЗ` / `РУС` / `ENG`):** Instant client-side switching with `localStorage` persistence and dynamic `<html lang="...">` updates.
- **Responsive Design:** Mobile-first grid layout tested from `360px` to `1440px+` with an accessible mobile navigation menu.
- **Client-Side Form Validation & XSS Safety:** Uses `textContent` rendering and strict input checks without exposing personal identifiers.
- **Privacy by Design:** Zero tracking cookies, no third-party analytics, and explicit privacy notice in the footer.

## Project Structure
- `index.html` — Semantic page layout and accessibility landmarks
- `style.css` — Responsive dark-emerald & gold theme styling
- `translations.js` — Complete Kazakh, Russian, and English localization dictionary
- `app.js` — Language switcher, mobile menu toggle, and contact form validation
- `AGENTS.md` — Engineering constraints and context guidelines for AI-assisted development
- `docs/` — Editable PlantUML architecture and use-case diagram sources

## Local Run
Open `index.html` directly in any modern browser or serve locally with VS Code Live Server / `python -m http.server 8000`.

## License & Attribution
- Code licensed under the MIT License (`LICENSE`).
- All biographical details and project descriptions belong to Batyr Zaken. No external third-party UI libraries or copyrighted media were used.