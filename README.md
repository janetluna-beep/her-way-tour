# Her Way · A Taste of Tradition 🧀🍃

An interactive, gamified website for the **Her Way Tour Package** to
**Sta. Cruz, Laguna** — home of the Kesong Puti Festival.

Visitors learn how **kesong puti** (traditional Filipino carabao-milk cheese)
is made by playing a five-step mini-game, from milking the carabao to wrapping
the cheese in banana leaves — then earn stars, take a quiz, and download a
"Kesong Puti Master" certificate. No login required.

## Features

- 🎮 **Kesong Puti Master game** — 5 interactive steps (milk, heat, curdle,
  cut, wrap) with scoring and fun facts
- 📝 **Quiz** — 5 questions for bonus points
- 🏅 **Certificate** — personalized, downloadable PNG (canvas-rendered)
- 🏺 **Tradition timeline** — the story of kesong puti
- 🎒 **Tour package section** — inclusions and 2-day itinerary
- ♿ Keyboard-friendly, responsive, single-page static site

## Tech

- [React](https://react.dev) + [Vite](https://vite.dev)
- Plain CSS with a hand-drawn "sketchbook" design system
- Google Fonts: Caveat (display) + Nunito (body)

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # outputs to dist/
npm run preview # preview the production build
```

## Deploy

Any static host works (GitHub Pages, Netlify, Vercel). For GitHub Pages,
serve the `dist/` folder from the `gh-pages` branch or via Actions.
