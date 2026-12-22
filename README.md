# Portfolio

The personal portfolio of **RubahAnomali**, web and game developer and cyber security student. The home page uses full-screen slides with dark and light themes. The portfolio includes a searchable game library, Windows downloads, a development case study, open-source tools, and a photography gallery.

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

The Photography tab under Other Projects shows the pictures listed in `galleryTabs` in `site.ts`. The files are in `public/media/photos/`. Use a tile's `focus` to position its 16:9 crop. The gallery links to the photography account on Instagram.

Game media lives in `public/media/games/`, including portrait covers, gameplay stills, and clips. Project media and additional Drowned Bell screenshots are in `public/media/projects/`. The share-preview image is `public/og.jpg` (1200×630) and is referenced from `index.html`.

## Hosting

The site is deployed on Vercel from this repository: every push to `main` builds and publishes it. The games are already built into `public/games/`, so the host only runs `npm run build`.

`vercel.json` gives versioned build assets long browser caching and gives replaceable media a one-hour cache. The HTML uses Vercel's revalidation defaults. Portfolio fonts are served with the build, and the GitHub feed loads when the Updates slide comes into view.

[Web Analytics](https://vercel.com/parel4/rubahanomali/analytics) and [Speed Insights](https://vercel.com/parel4/rubahanomali/speed-insights) run on production Vercel builds of the portfolio, Game Library, Downloads, and Drowned Bell case study. The main page counts as one view per visit to the document, even as the slide changes.

## The games

The Games slide shows up to six covers. The [Game Library](https://rubahanomali.vercel.app/library/) lists the full collection and lets you search by title, genre, and technology. Five games launch directly in the browser, and Drowned Bell opens the Windows download library. Each game is its own repository:

- **Drowned Bell** — 2D action game made in Unity. [Windows download](https://rubahanomali.vercel.app/downloads/#drowned-bell) · [Development case study](https://rubahanomali.vercel.app/drowned-bell/#development) · [Source](https://github.com/RubahAnomali/drowned-bell)
- **Breach Protocol** — turn-based tactics. [Play](https://rubahanomali.vercel.app/games/breach-protocol/) · [Source](https://github.com/RubahAnomali/breach-protocol)
- **Cyber-Parry Arena** — top-down arena action. [Play](https://rubahanomali.vercel.app/games/cyber-parry-arena/) · [Source](https://github.com/RubahAnomali/cyber-parry-arena)
- **Kinetic Courier** — first-person grapple-hook time trial. [Play](https://rubahanomali.vercel.app/games/kinetic-courier/) · [Source](https://github.com/RubahAnomali/kinetic-courier)
- **Slingshot Salvage** — orbital physics. [Play](https://rubahanomali.vercel.app/games/slingshot-salvage/) · [Source](https://github.com/RubahAnomali/slingshot-salvage)
- **Packet Ghost** — real-time network stealth. [Play](https://rubahanomali.vercel.app/games/packet-ghost/) · [Source](https://github.com/RubahAnomali/packet-ghost)

The five browser games' production builds are copied into `public/games/<name>/` so the site can host them. To refresh them, clone the repos into a folder named `game dev porto/` next to `package.json` and run:

```bash
npm run sync:games
```

## Other projects

- [BuildSift 0.3.1](https://github.com/RubahAnomali/buildsift/releases/tag/v0.3.1) filters selected third-party ad requests and compares page transfer sizes. The desktop release includes a Chromium build and a temporary Firefox preview.
- [patchlint](https://pypi.org/project/patchlint/) is a security linter for Dockerfiles, GitHub Actions workflows and Docker Compose. [Version 0.7.0](https://github.com/RubahAnomali/patchlint/releases/tag/v0.7.0) adds pre-commit integration and severity filtering.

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
