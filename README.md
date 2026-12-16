# CV & Portfolio Website (v3 Modern UI) — Muhammad Rizqi Maulana

A modern, responsive personal CV & Portfolio website built with **Clean Code** and **Separation of Concerns (SoC)** principles—featuring glassmorphism navigation, ambient mesh gradients, cursor spotlight cards, keyboard-navigable gallery modals, and zero heavy external framework dependencies.

---

## 📁 Folder & File Structure

```text
portfolio-muhammad-rizqi-maulana/
├── index.html                        # Semantic HTML5 layout with scroll progress & ambient backdrop
├── README.md                         # Project structure & maintenance guide
└── assets/
    ├── css/
    │   ├── variables.css             # Design Tokens (gradients, glassmorphism, dark/light mode)
    │   ├── base.css                  # Reset, dot-grid background, scroll progress & print CV (Di hidden) styles
    │   ├── layout.css                # Floating glass navbar, ambient Hero, Bento profile card & footer
    │   └── components.css            # Glowing timeline, Bento skills, framed project cards & modal
    ├── js/
    │   ├── data/
    │   │   └── portfolio-data.js     # Central data store for CV, Experience, Education, Skills & Projects
    │   ├── components/
    │   │   ├── render-sections.js    # Renderer for Hero Bento card, Resume, Skills & Contact CTA
    │   │   ├── portfolio-filter.js   # Segmented filter & window-framed project card renderer
    │   │   └── project-modal.js      # Case study modal with Prev/Next controls & keyboard shortcuts
    │   └── main.js                   # Entry point: Theme toggle, scroll progress, cursor glow & CV print                          # Di hidden
    └── images/
        ├── profile/
        │   └── avatar.jpeg            # Profile photo
        └── projects/                 # Collection of mobile & web project screenshots
```
