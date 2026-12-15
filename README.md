# AURA — Maison Haute Parfumerie

![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-06B6D4?style=flat-square&logo=tailwindcss)
![GSAP](https://img.shields.io/badge/GSAP-3.12-88CE02?style=flat-square&logo=greensock)
![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?style=flat-square&logo=vite)
![Streamlit](https://img.shields.io/badge/Streamlit-1.38+-FF4B4B?style=flat-square&logo=streamlit)

> **Luxury haute parfumerie campaign showcase.**
> An atmospheric fragrance experience built with React, TypeScript, Tailwind CSS, GSAP (`Draggable` & `ScrollTrigger`), Lenis smooth scrolling, and a self-contained Streamlit static-serving host.

---

## Preview Gallery

### Hero Campaign — Streamlit Live View
![AURA Parfums Streamlit Hero](screenshots/streamlit-hero.png)

| Ocean Blue Aquatic World | The Extrait Archive |
| :---: | :---: |
| ![Ocean Blue Campaign](screenshots/world-showcase.png) | ![Five Olfactory Worlds Archive](screenshots/sections.png) |

---

## Five Olfactory Worlds

| # | Fragrance | Family | Tagline | Pyramid (Top / Heart / Base) | 50 ml Price |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `01` | **Rose Noir** | `Floral` | *The essence of desire.* | Blackcurrant & Pink Pepper / Damascus Rose & Velvet Peony / Smoked Oud & Warm Amber | `$185` |
| `02` | **Ocean Blue** | `Aquatic` | *Beyond the horizon.* | Calabrian Bergamot & Sea Spray / Blue Cypress & Mineral Salt / Sunlit Driftwood & White Musk | `$175` |
| `03` | **Vanilla Silk** | `Gourmand` | *Effortlessly warm.* | White Pear & Almond Blossom / Madagascar Vanilla & Cashmere / Creamy Sandalwood & Tonka | `$180` |
| `04` | **Wild Forest** | `Woody` | *Nature without boundaries.* | Crushed Cypress & Matcha Leaf / Wild Oakmoss & Cedarwood / Haitian Vetiver & Dark Patchouli | `$190` |
| `05` | **Midnight** | `Oriental` | *Mystery after dark.* | Spiced Plum & Saffron / Black Velvet Orchid & Myrrh / Smoked Incense & Dark Ambergris | `$210` |

Available flacon volumes (`BOTTLE_SIZES`): **30 ml** (`-$40`), **50 ml** (base), and **100 ml** (`+$55`), plus the **5 × 10 ml Wardrobing Coffret** (`$95`).

---

## Highlights & Motion Choreography

- **Cinematic Flacon Stage (`HeroAura.tsx`)**: Full-viewport glass bottle centerpiece layered over 16:9 campaign photography, ambient light motes, water droplets (for *Ocean Blue*), floating botanical elements, pointer parallax, keyboard/arrow controls, swipe navigation (`GSAP Draggable`), and live volume pricing.
- **The Extrait Archive & Olfactory Pyramid (`AtelierSections.tsx`)**: Five editorial fragrance tiles synced with the hero stage, animated Top/Heart/Base note breakdown with Sillage & Longevity meters, and Grasse maceration story reveals.
- **Demo Atelier Bag (`BagDrawer.tsx`)**: Slide-over shopping bag with flacon size details and demo-only checkout flow.
- **Zero-Node Streamlit Deployment (`streamlit_app.py`)**: Serves the prebuilt Vite bundle (`static/`) via Streamlit's `enableStaticServing = true`, running cleanly on `localhost` and Streamlit Community Cloud.

---

## Repository Structure

```text
aura-parfums/
├── .streamlit/
│   └── config.toml              # Enables Streamlit static serving & headless mode
├── public/images/               # Straight-on bottle PNGs, 16:9 scenes & botanical props
├── screenshots/                 # Verified Streamlit preview screenshots
├── src/
│   ├── components/
│   │   ├── AtelierSections.tsx  # Extrait archive grid, scent notes & brand story
│   │   ├── BagDrawer.tsx        # Atelier slide-over shopping bag (demo checkout)
│   │   ├── HeroAura.tsx         # 5-world flacon hero, motes/droplets & size selector
│   │   └── Navbar.tsx           # Editorial navigation bar & search/bag triggers
│   ├── data/perfumes.ts         # Olfactory worlds, pyramid notes, palettes & props
│   ├── App.tsx                  # Lenis + ScrollTrigger setup & active fragrance state
│   ├── index.css                # Serif editorial styling & Tailwind CSS
│   └── main.tsx                 # React root entry point
├── static/                      # Prebuilt Vite production bundle served by Streamlit
├── index.html
├── package.json
├── requirements.txt             # Python dependency (streamlit>=1.38.0)
├── streamlit_app.py             # Full-bleed Streamlit iframe host (/app/static/index.html)
└── vite.config.ts               # Configured with base: './' & static/ watcher ignore
```

---

## Quick Start

### 1. Run Locally on Streamlit
```bash
pip install -r requirements.txt
streamlit run streamlit_app.py
```
Then open `http://localhost:8501` in your browser.

### 2. Frontend Development & Rebuilding Assets (Optional)
If you edit files under `src/`, rebuild `static/` before committing:
```bash
npm install
npm run dev                        # Local Vite dev server
npm run build -- --outDir static   # Rebuild static/ bundle for Streamlit
```

---

## Private GitHub & Streamlit Community Cloud Deployment

1. Push to your **Private** GitHub repository (`PiyushVasaikar/aura-parfums`):
   ```bash
   git push -u origin main
   ```
2. Sign in to [Streamlit Community Cloud](https://share.streamlit.io/) with GitHub (`PiyushVasaikar`).
3. Click **Create app** and configure:
   - **Repository**: `PiyushVasaikar/aura-parfums`
   - **Branch**: `main`
   - **Main file path**: `streamlit_app.py`
4. Keep app visibility set to **Private / Restricted** in **Settings -> Sharing** while testing.
