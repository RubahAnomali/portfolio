# Portfolio

The personal portfolio of **RubahAnomali**: web and game developer, cyber security student. A single page of full-screen slides, with dark and light themes, five games you can play in the browser, a Unity game, and a photography gallery.

**Live site: [rubahanomali.vercel.app](https://rubahanomali.vercel.app)**

Built with React 19, TypeScript and Vite. No UI library: the layout, motion and 3D map are plain CSS and SVG.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type check + production bundle in dist/
npm run lint
```

## Where to change things

Everything you read on the site lives in [`src/data/site.ts`](src/data/site.ts): the profile and bio, social links, projects, updates, skills and the build log. Styles are in `src/styles/index.css`.

The Photography slide shows the pictures listed in `galleryTabs` in `site.ts`; the files are in `public/media/photos/` (about 960 px wide, no metadata) and a tile can set a `focus` to choose where its 16:9 crop sits. Its "More" button goes to the Instagram account the pictures come from.

Media for the games is in `public/media/games/` (one screenshot and one short clip per game, set through `image` and `video` in `site.ts`); other projects use `public/media/projects/`. A game can also have a square `cardVideo` for the Projects card; Cyber-Parry Arena's follows the player. The share-preview image is `public/og.jpg` (1200×630), referenced from the meta tags in `index.html`.

## Hosting

The site is deployed on Vercel from this repository: every push to `main` builds and publishes it. The games are already built into `public/games/`, so the host only runs `npm run build`.

`vercel.json` gives versioned build assets long browser caching and gives replaceable media a one-hour cache. The HTML uses Vercel's revalidation defaults. Portfolio fonts are served with the build, and the GitHub feed loads when the Updates slide comes into view.

[Web Analytics](https://vercel.com/parel4/rubahanomali/analytics) and [Speed Insights](https://vercel.com/parel4/rubahanomali/speed-insights) run on production Vercel builds of the portfolio, Game Library, Downloads, and Drowned Bell case study. The main page counts as one view per visit to the document, even as the slide changes.

## The games

The Games slide shows up to six covers. The [Game Library](https://rubahanomali.vercel.app/library/) lists the full collection and lets you search by title, genre, and technology. Five games launch directly in the browser, and Drowned Bell opens the Windows download library. Each game is its own repository:

- [Breach Protocol](https://github.com/RubahAnomali/breach-protocol): turn-based tactics
- [Cyber-Parry Arena](https://github.com/RubahAnomali/cyber-parry-arena): top-down arena action
- [Kinetic Courier](https://github.com/RubahAnomali/kinetic-courier): first-person grapple-hook time trial
- [Slingshot Salvage](https://github.com/RubahAnomali/slingshot-salvage): orbital physics
- [Packet Ghost](https://github.com/RubahAnomali/packet-ghost): real-time network stealth
- [Drowned Bell](https://rubahanomali.vercel.app/downloads/) — 2D soulslike made in Unity. The Game Downloads library links to its Windows build, release notes and development case study.

The five browser games' production builds are copied into `public/games/<name>/` so the site can host them. To refresh them, clone the repos into a folder named `game dev porto/` next to `package.json` and run:

```bash
npm run sync:games
```

## Other projects

- [BuildSift 0.3.1](https://github.com/RubahAnomali/buildsift/releases/tag/v0.3.1) filters selected third-party ad requests and compares page transfer sizes. The desktop release includes a Chromium build and a temporary Firefox preview.
- [patchlint](https://pypi.org/project/patchlint/) is a security linter for Dockerfiles, GitHub Actions workflows and Docker Compose. Version 0.7.0 adds pre-commit integration and severity filtering.

## Live updates

The Updates slide reads the latest public repositories from the GitHub API and falls back to the list in `site.ts` when offline or rate-limited.

## Motion and accessibility

- Animations are always on. Adding `?motion=reduced` to the address turns them off for that page view.
- The page moves one slide per wheel tick, arrow key or Page key, and all slides stay reachable from the nav.
- At 960 px wide or less the page scrolls normally.

## Project layout

```
src/
  components/    nav, side strip, frame, overlay, clip player, slides in sections/
  hooks/         page flow, active slide, URL hash, theme, GitHub feed
  data/site.ts   all content
  styles/        design tokens and every slide's styles
public/
  games/         built games
  media/games/   screenshots and clips
scripts/         sync-games.mjs
```
