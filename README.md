# Her Way · A Taste of Tradition 🧀🍃

An interactive, gamified website for the **Her Way Tour Package** to
**Sta. Cruz, Laguna** — home of the Kesong Puti Festival.

Visitors learn how **kesong puti** (traditional Filipino carabao-milk cheese)
is made by playing a five-step mini-game, from milking the carabao to wrapping
the cheese in banana leaves — then earn stars, and download a
"Kesong Puti Master" certificate. No login required.

## Features

- 🎮 **Kesong Puti Master game** — 5 interactive steps (milk, heat, curdle,
  cut, wrap) with scoring and fun facts
- 🏅 **Certificate** — personalized, downloadable PNG (canvas-rendered)
- 🏺 **Tradition timeline** — the story of kesong puti
- 🎒 **Tour package section** — inclusions and highlights
- ♿ Keyboard-friendly, mobile-first, single-page static site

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

## Native Android app

The native Android Studio project is in `android/`. It is implemented in Java
with XML layouts and includes the Kesong Puti Master game, tradition notes,
tour package details, and booking contact action.

Open the `android/` directory in Android Studio, allow Gradle sync to finish,
then run the `app` configuration on an emulator or connected Android device.
The project uses Android Gradle Plugin 8.13.2, Java 17, and Android SDK 35.

## Deploy

Any static host works (GitHub Pages, Netlify, Vercel). For GitHub Pages,
serve the `dist/` folder from the `gh-pages` branch or via Actions.
