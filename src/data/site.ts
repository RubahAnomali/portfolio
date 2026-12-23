// All portfolio content lives here. Swap in your real info.

export interface NavItem {
  id: string
  label: string
}

export interface Social {
  label: string
  href: string
  icon: 'github' | 'linkedin' | 'dribbble' | 'youtube' | 'mail' | 'x' | 'facebook' | 'instagram' | 'discord' | 'tiktok'
}

export interface Project {
  /** Listed in the hero and the Games tabs even without a browser build (a "Play" link is not needed). */
  featured?: boolean
  title: string
  kind: string
  /** Month and year shown next to the kind, e.g. 'Aug 2026'. */
  year: string
  summary: string
  tags: string[]
  links: { label: string; href: string }[]
  /** Optional screenshot in /public, e.g. '/projects/ledgerly.jpg'. Falls back to the gradient. */
  image?: string
  /** Portrait artwork for the Games library. */
  posterImage?: string
  /** Additional gameplay stills for the game detail panel. */
  screenshots?: readonly string[]
  /** Focal point of the gameplay image when cropped into a portrait cover. */
  coverFocus?: string
  /** Optional short muted loop in /public (mp4). Plays on the selected Projects card; `image` stays as the poster. */
  video?: string
  /** Optional square cut of the clip for the Projects card, e.g. one that follows the player. Falls back to `video`. */
  cardVideo?: string
  /** Optional square still for the Projects card, used instead of `image` (which is 16:9 and gets cropped there). */
  cardImage?: string
  /** Placeholder cover gradient. */
  cover: string
}

export interface UpdateItem {
  title: string
  date: string
  tag: string
  href: string
  releaseHref?: string
  image?: string
  /** Optional gameplay loop, played on the featured Updates card. */
  video?: string
  cover: string
}

export interface SkillNode {
  id: string
  title: string
  blurb: string
  items: string[]
  /** Position on the map in hex-grid coordinates (col,row). */
  col: number
  row: number
}

export interface Chapter {
  period: string
  role: string
  company: string
  points: string[]
  /** Optional picture for the big card; without one the card keeps its plain gradient. */
  image?: string
}

export interface GalleryItem {
  title: string
  cover: string
  image?: string
  /** Where the 16:9 tile crops the picture (CSS background-position), so a tall photo keeps its subject. */
  focus?: string
}

export const profile = {
  name: 'RubahAnomali',
  githubUser: 'RubahAnomali',
  /** Huge hero wordmark. */
  wordmark: 'RUBAHANOMALI',
  brandMark: 'RA',
  role: 'Web & Game Developer · Cyber Security Student',
  tagline: 'Building interactive web experiences, WebGL graphics, and indie games.',
  codename: 'Operator: Foxxy',
  rank: 4,
  class: 'Web & Game Developer',
  codeVoice: 'Open to internships · collaborations · freelance',
  bio: [
    'I’m a Computer Science (Informatika) student at Universitas Pelita Harapan specializing in Cyber Security, with a strong focus on web development, real-time WebGL graphics, and game design. I enjoy turning complex math and system logic into responsive, interactive browser experiences.',
    'Based in Tangerang, Indonesia, I spend my time building web applications, experimenting with shaders and game mechanics, and exploring how security fits into modern software architecture. Away from the screen I take photos around the city, mostly at night. You can see them under Other Projects. Currently open to internships, collaborations, and freelance projects.',
  ],
  stats: [
    { label: 'Web & Frontend', value: 88 },
    { label: 'Game Dev & WebGL', value: 85 },
    { label: 'Cyber Security', value: 80 },
    { label: 'UI / Design Sense', value: 82 },
  ],
  /** Full-length cut-out of you sitting, with a transparent background, a file in /public (WebP, 385 x 582). The About stage
   *  puts the frame's top edge at the seat (the `--seat` value in index.css), so a different picture needs that value
   *  checked. Leave undefined to show a silhouette. */
  photo: '/media/portrait.webp' as string | undefined,
  email: 'rubahanomali@gmail.com',
  /** Path or URL of your résumé PDF (e.g. '/resume.pdf' in /public). Leave empty to hide the button. */
  resumeHref: '',
  location: 'Tangerang, Indonesia',
  footerLine: 'Crafting code, shaders, and controlled chaos.',
  copyright: '© 2026 RubahAnomali.',
}

export interface RosterEntry {
  id: string
  /** 3-4 letters shown on the thumbnail. */
  short: string
  label: string
  class: string
  blurb: string
  bio: string[]
  stats: { label: string; value: number }[]
}

/** The "operator roster" on the About slide: switch between facets of your profile. */
export const roster: RosterEntry[] = [
  { id: 'all', short: 'ALL', label: 'Overview', class: profile.class, blurb: 'The full profile.', bio: profile.bio, stats: profile.stats },
  {
    id: 'web',
    short: 'WEB',
    label: 'Web & Frontend',
    class: 'Web Developer',
    blurb: 'Responsive, interactive browser experiences.',
    bio: [
      'I build web applications and responsive interfaces, turning complex math and system logic into smooth, interactive browser experiences.',
      'I care about the details between design and code: layout, motion and usability.',
    ],
    stats: [
      { label: 'Web & Frontend', value: 88 },
      { label: 'UI / Design Sense', value: 82 },
    ],
  },
  {
    id: 'game',
    short: 'GAME',
    label: 'Game Dev & WebGL',
    class: 'Game Developer',
    blurb: 'Shaders, real-time graphics and game mechanics.',
    bio: [
      'Real-time WebGL graphics, shaders and game mechanics are where I spend most of my free time.',
      'My five browser games use procedural visuals and synthesised audio. My Unity project, Drowned Bell, is a four-chapter 2D action game with a downloadable Windows build.',
    ],
    stats: [{ label: 'Game Dev & WebGL', value: 85 }],
  },
  {
    id: 'security',
    short: 'SEC',
    label: 'Cyber Security',
    class: 'Cyber Security Student',
    blurb: 'Security in modern software architecture.',
    bio: [
      'I study Cyber Security at Universitas Pelita Harapan: network and system security, cryptography and secure web engineering.',
      'I build open-source tools alongside my security studies. patchlint checks Docker and GitHub Actions configuration. BuildSift filters selected third-party ad requests and compares page transfer sizes.',
    ],
    stats: [{ label: 'Cyber Security', value: 80 }],
  },
]

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'games', label: 'Games' },
  { id: 'about', label: 'About' },
  { id: 'updates', label: 'Updates' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Other Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

export const downloadLibrary = {
  href: '/downloads/',
  title: 'Game Downloads',
  intro: 'Download and install my desktop games.',
  linkLabel: 'Game & download',
}

export const gameLibrary = {
  href: '/library/',
  title: 'Game Library',
  linkLabel: 'View Game Library',
}

const buildSift = {
  version: '0.3.1',
  source: 'https://github.com/RubahAnomali/buildsift',
  release: 'https://github.com/RubahAnomali/buildsift/releases/tag/v0.3.1',
  firefox: 'https://addons.mozilla.org/en-US/firefox/addon/buildsift-ad-blocker-page-size/',
  edge: 'https://microsoftedge.microsoft.com/addons/detail/lenbjlabfigmcijljnhbidcbnfacailc',
  cover: 'linear-gradient(135deg, #0d252d, #12383b)',
  image: '/media/projects/buildsift.webp',
}

export const drownedBell = {
  id: 'drowned-bell',
  title: 'Drowned Bell',
  platform: 'Version 1.0 · Unity · C# · Windows x64',
  summary: 'Descend a flooded bell tower in a four-chapter 2D action game built in Unity. Read enemy windups, swing your salvage hook and open shortcuts back to safety.',
  intro: 'A 2D action game about a salvage diver descending a flooded bell tower. I built the movement, hook combat and four-chapter campaign around one goal: make a tough fight readable enough that players know what to try on their next run.',
  caseStudy: '/drowned-bell/#development',
  source: 'https://github.com/RubahAnomali/drowned-bell',
  release: 'https://github.com/RubahAnomali/drowned-bell/releases/tag/v1.0',
  download: 'https://github.com/RubahAnomali/drowned-bell/releases/download/v1.0/Drowned-Bell-1.0-Windows-x64.zip',
  playtestWorksheet: 'https://github.com/RubahAnomali/drowned-bell/releases/download/v1.0/Drowned-Bell-1.0-Playtest.pdf',
  downloadLabel: 'Download for Windows',
  packageDetails: 'Windows x64 · ZIP · 36 MB',
  install: [
    'Download and extract the entire ZIP.',
    'Open Drowned Bell/DrownedBell.exe.',
    'Press Enter or click to begin. See PLAY.txt for the controls.',
  ],
  cover: '/media/projects/drowned-bell/tidekeeper-1-0.webp',
  coverAlt: 'The diver faces the crowned Tidekeeper as it raises its hammer beside the Sea Gate wheel',
  playtest: 'I played the game myself and shared it with friends for hands-on testing. The movement figures above come from the in-game test room.',
  qaSummary: 'All 266 automated core checks passed. A separate run of the extracted Windows build covered all four chapters, the optional Undertow route, the credits and a restart.',
  qaReport: 'https://github.com/RubahAnomali/drowned-bell/blob/v1.0/docs/qa-windows-1.0.txt',
  highlights: [
    {
      title: 'Measure the jump, then build the rooms',
      text: 'The test room measured a full jump at 3.26 tiles high and a running jump at 5.33 tiles across. I kept required climbs to two tiles and gaps to three, leaving room for mistimed inputs. Optional routes can ask more of the player.',
      image: 'pixel_test_room.webp',
      alt: 'Movement test room with tiled platforms and the measurement display',
    },
    {
      title: 'Teach the boss move before the fight',
      text: 'Ripple Walk lets the player practise jumping a floor wave from a safe block. The Undertoll brings that same attack into its slam. Bosses vary their attack order while keeping a visible windup and a recovery window where the player can strike.',
      image: '15_boss_slam_windup.webp',
      alt: 'The Undertoll rising before its slam attack',
    },
    {
      title: 'Give exploration a shortcut home',
      text: 'In The Undertow, two optional Archive rooms lead to a lost dispatch. Undertow Gauge teaches the tide cycle. Dispatch Vault adds a delayed echo, then opens a courier lift back to the lamp.',
      image: 'dispatch-vault.webp',
      alt: 'The diver crosses a flooded channel beneath rows of filing drawers in Dispatch Vault',
    },
  ],
}

export const downloadableGames = [drownedBell]

/** The Instagram account the photos come from: the Photography slide's "More" button and a social link go here. */
export const photographyHref = 'https://www.instagram.com/almbakapuji/'

export const socials: Social[] = [
  { label: 'GitHub', href: 'https://github.com/RubahAnomali', icon: 'github' },
  { label: 'Email', href: `mailto:${profile.email}`, icon: 'mail' },
  { label: 'Instagram', href: 'https://www.instagram.com/prlpyl/', icon: 'instagram' },
  { label: 'Photography on Instagram', href: photographyHref, icon: 'instagram' },
  // To add another network, push an entry here; the right strip and the Contact slide pick it up. An entry with an
  // empty href is drawn as an inactive icon in the strip and left out of Contact.
]

export const updates: UpdateItem[] = [
  { title: `BuildSift ${buildSift.version} — desktop release`, date: '2026.12.19', tag: 'Browser extension', href: buildSift.source, releaseHref: buildSift.release, cover: buildSift.cover, image: buildSift.image },
  { title: 'patchlint 0.7.0 — pre-commit, new checks and severity filtering', date: '2026.12.12', tag: 'Security', href: 'https://github.com/RubahAnomali/patchlint', releaseHref: 'https://github.com/RubahAnomali/patchlint/releases/tag/v0.7.0', cover: 'linear-gradient(120deg, #07141a, #0b7894 60%, #ff7a59)', image: '/media/projects/patchlint.jpg', video: '/media/projects/patchlint.mp4' },
  { title: 'Drowned Bell 1.0 — Windows release', date: '2026.12.10', tag: 'Game', href: drownedBell.source, releaseHref: drownedBell.release, cover: 'linear-gradient(120deg, #0b0f14, #2f4b55 60%, #d79a3b)', image: drownedBell.cover, video: '/media/games/drowned-bell.mp4' },
  { title: 'Packet Ghost — network stealth and infiltration', date: '2026.11.25', tag: 'Game', href: 'https://github.com/RubahAnomali/packet-ghost', cover: 'linear-gradient(120deg, #0a1014, #2c6f66 60%, #ff5a3c)', image: '/media/games/packet-ghost.jpg', video: '/media/games/packet-ghost.mp4' },
  { title: 'Slingshot Salvage — orbital salvage game', date: '2026.11.10', tag: 'Game', href: 'https://github.com/RubahAnomali/slingshot-salvage', cover: 'linear-gradient(120deg, #0a2a5e, #2a6fd6 60%, #e8c25a)', image: '/media/games/slingshot-salvage.jpg', video: '/media/games/slingshot-salvage.mp4' },
  { title: 'Kinetic Courier — grapple-hook time trial', date: '2026.10.12', tag: 'Game', href: 'https://github.com/RubahAnomali/kinetic-courier', cover: 'linear-gradient(120deg, #2b2b2e, #c4562a 60%, #f0b27a)', image: '/media/games/kinetic-courier.jpg', video: '/media/games/kinetic-courier.mp4' },
  { title: 'Cyber-Parry Arena — parry-driven arena action', date: '2026.09.20', tag: 'Game', href: 'https://github.com/RubahAnomali/cyber-parry-arena', cover: 'linear-gradient(120deg, #0b0f24, #1fb5d6 55%, #d63ad0)', image: '/media/games/cyber-parry-arena.jpg', video: '/media/games/cyber-parry-arena.mp4' },
  { title: 'Breach Protocol — tactical room clearing', date: '2026.08.15', tag: 'Game', href: 'https://github.com/RubahAnomali/breach-protocol', cover: 'linear-gradient(120deg, #1a1d22, #4a5560 55%, #c0392b)', image: '/media/games/breach-protocol.jpg', video: '/media/games/breach-protocol.mp4' },
]

export const skillNodes: SkillNode[] = [
  {
    id: 'web',
    title: 'Web',
    blurb: 'Responsive, interactive browser experiences.',
    items: ['JavaScript', 'TypeScript', 'HTML / CSS', 'Vite'],
    col: 4,
    row: 2,
  },
  {
    id: 'games',
    title: 'Game Dev',
    blurb: 'Shaders, real-time graphics and game mechanics.',
    items: ['Game Development', 'Unity / C#', 'WebGL', 'Canvas 2D', 'Three.js', 'WebAudio synthesis', 'Utility AI', 'HFSM'],
    col: 7,
    row: 2,
  },
  {
    id: 'security',
    title: 'Security',
    blurb: 'Studying how security fits into modern software architecture.',
    items: ['Cyber Security', 'Cryptography', 'Network security', 'System security', 'Secure web engineering', 'DevSecOps', 'Static analysis', 'Python'],
    col: 4,
    row: 4,
  },
  {
    id: 'systems',
    title: 'Systems',
    blurb: 'Linux servers and virtual machines.',
    items: ['Linux / Ubuntu Server', 'Oracle VM'],
    col: 7,
    row: 5,
  },
  {
    id: 'photo',
    title: 'Photography',
    blurb: 'Night and street photography around the city, plus skies.',
    items: ['Night photography', 'Street photography', 'Long exposure'],
    col: 9,
    row: 3,
  },
]

export const projects: Project[] = [
  {
    title: 'Drowned Bell',
    kind: 'Unity game',
    year: 'Dec 2026',
    summary: drownedBell.summary,
    tags: ['Unity', 'C#', 'Pixel art', 'FSM'],
    links: [
      { label: downloadLibrary.linkLabel, href: downloadLibrary.href },
      { label: 'Development case study', href: drownedBell.caseStudy },
      { label: 'Source', href: drownedBell.source },
    ],
    featured: true,
    cover: 'linear-gradient(135deg, #0b0f14, #2f4b55 55%, #d79a3b)',
    image: drownedBell.cover,
    posterImage: '/media/games/covers/drowned-bell.webp',
    screenshots: [
      '/media/projects/drowned-bell/dispatch-vault.webp',
      '/media/projects/drowned-bell/15_boss_slam_windup.webp',
    ],
    coverFocus: '70% center',
    video: '/media/games/drowned-bell.mp4',
  },
  {
    title: 'Breach Protocol',
    kind: 'Tactical game',
    year: 'Aug 2026',
    summary: 'Turn-based room clearing in the spirit of Into the Breach. Enemies telegraph their next move; you kill, shove or pin them to break it. Procedural art, synthesised sound, undo/redo.',
    tags: ['TypeScript', 'Canvas 2D', 'WebAudio', 'Vite'],
    links: [
      { label: 'Play', href: '/games/breach-protocol/' },
      { label: 'Source', href: 'https://github.com/RubahAnomali/breach-protocol' },
    ],
    cover: 'linear-gradient(135deg, #14171b, #3d4a56 55%, #c0392b)',
    image: '/media/games/breach-protocol.jpg',
    posterImage: '/media/games/covers/breach-protocol.webp',
    screenshots: ['/media/games/screenshots/breach-protocol-2.webp', '/media/games/screenshots/breach-protocol-6.webp'],
    coverFocus: '28% center',
    video: '/media/games/breach-protocol.mp4',
  },
  {
    title: 'Cyber-Parry Arena',
    kind: 'Action game',
    year: 'Sep 2026',
    summary: 'Top-down arena action. Deflect sniper rail shots back at their owners, stun lunges with a timed parry, dash through lines and flank shielded units.',
    tags: ['TypeScript', 'Canvas 2D', 'Utility AI', 'WebAudio'],
    links: [
      { label: 'Play', href: '/games/cyber-parry-arena/' },
      { label: 'Source', href: 'https://github.com/RubahAnomali/cyber-parry-arena' },
    ],
    cover: 'linear-gradient(135deg, #0a0e22, #1fb5d6 55%, #d63ad0)',
    image: '/media/games/cyber-parry-arena.jpg',
    posterImage: '/media/games/covers/cyber-parry-arena.webp',
    screenshots: ['/media/games/screenshots/cyber-parry-arena-2.webp', '/media/games/screenshots/cyber-parry-arena-6.webp'],
    coverFocus: '90% center',
    video: '/media/games/cyber-parry-arena.mp4',
    cardVideo: '/media/games/cyber-parry-arena-card.mp4',
  },
  {
    title: 'Kinetic Courier',
    kind: '3D game',
    year: 'Oct 2026',
    summary: 'First-person, momentum-based grapple-hook time trial across a brutalist rooftop course. Spring-damper rope, wall-runs, drones and a ghost replay of your best run.',
    tags: ['TypeScript', 'Three.js', 'HFSM', 'Procedural'],
    links: [
      { label: 'Play', href: '/games/kinetic-courier/' },
      { label: 'Source', href: 'https://github.com/RubahAnomali/kinetic-courier' },
    ],
    cover: 'linear-gradient(135deg, #2a2a2d, #c4562a 55%, #f4c28f)',
    image: '/media/games/kinetic-courier.jpg',
    posterImage: '/media/games/covers/kinetic-courier.webp',
    screenshots: ['/media/games/screenshots/kinetic-courier-2.webp', '/media/games/screenshots/kinetic-courier-6.webp'],
    video: '/media/games/kinetic-courier.mp4',
  },
  {
    title: 'Slingshot Salvage',
    kind: 'Physics game',
    year: 'Nov 2026',
    summary: 'A cyanotype-blueprint orbital salvage game. Tether pods, use free gravity, tow them to the drop zone and keep fuel, hull and cargo alive.',
    tags: ['TypeScript', 'Canvas 2D', 'Orbital physics', 'WebAudio'],
    links: [
      { label: 'Play', href: '/games/slingshot-salvage/' },
      { label: 'Source', href: 'https://github.com/RubahAnomali/slingshot-salvage' },
    ],
    cover: 'linear-gradient(135deg, #0a2a5e, #2a6fd6 55%, #e8c25a)',
    image: '/media/games/slingshot-salvage.jpg',
    posterImage: '/media/games/covers/slingshot-salvage.webp',
    screenshots: ['/media/games/screenshots/slingshot-salvage-2.webp', '/media/games/screenshots/slingshot-salvage-6.webp'],
    video: '/media/games/slingshot-salvage.mp4',
  },
  {
    title: 'Packet Ghost',
    kind: 'Stealth game',
    year: 'Nov 2026',
    summary: 'Real-time network infiltration. Crack a procedural corporate graph node by node while ICE hunters triangulate your noise through a shared blackboard. Play from the graph or the built-in console.',
    tags: ['TypeScript', 'Canvas 2D', 'Graph AI', 'WebAudio'],
    links: [
      { label: 'Play', href: '/games/packet-ghost/' },
      { label: 'Source', href: 'https://github.com/RubahAnomali/packet-ghost' },
    ],
    cover: 'linear-gradient(135deg, #0a1014, #2c6f66 55%, #ff5a3c)',
    image: '/media/games/packet-ghost.jpg',
    posterImage: '/media/games/covers/packet-ghost.webp',
    screenshots: ['/media/games/screenshots/packet-ghost-2.webp', '/media/games/screenshots/packet-ghost-6.webp'],
    video: '/media/games/packet-ghost.mp4',
  },
  {
    title: 'patchlint',
    kind: 'Security tool',
    year: 'Dec 2026',
    summary: 'A security linter for Dockerfiles, GitHub Actions workflows and Docker Compose. Each finding explains the risk and how to fix it. Version 0.7.0 adds pre-commit integration, severity filtering and three new checks.',
    tags: ['Python', 'DevSecOps', 'SARIF', 'PyPI'],
    links: [
      { label: 'PyPI', href: 'https://pypi.org/project/patchlint/' },
      { label: 'Release notes', href: 'https://github.com/RubahAnomali/patchlint/releases/tag/v0.7.0' },
      { label: 'Source', href: 'https://github.com/RubahAnomali/patchlint' },
    ],
    cover: 'linear-gradient(135deg, #07141a, #0b7894 55%, #ff7a59)',
    image: '/media/projects/patchlint.jpg',
    video: '/media/projects/patchlint.mp4',
    cardImage: '/media/projects/patchlint-card.jpg',
    cardVideo: '/media/projects/patchlint-card.mp4',
  },
  {
    title: 'BuildSift',
    kind: 'Browser extension',
    year: 'Dec 2026',
    summary: `Block selected third-party ad requests, pause blocking per site and compare page transfer sizes against a saved measurement. Version ${buildSift.version} is available on Firefox Add-ons and Microsoft Edge Add-ons.`,
    tags: ['JavaScript', 'WebExtensions', 'Chromium', 'Firefox'],
    links: [
      { label: 'Add to Firefox', href: buildSift.firefox },
      { label: 'Get for Edge', href: buildSift.edge },
      { label: 'GitHub release', href: buildSift.release },
      { label: 'Source', href: buildSift.source },
    ],
    cover: buildSift.cover,
    image: buildSift.image,
    cardImage: '/media/projects/buildsift-card.webp',
  },
]

/** Games you can play in the browser: their first link is "Play". The hero and the Games tabs only list these. */
export const isPlayable = (p: Project) => p.links[0]?.label === 'Play'
/** Games shown in the hero and the Games tabs: the playable ones, and the featured ones without a browser build. */
export const isFeatured = (p: Project) => isPlayable(p) || !!p.featured
export const games = projects.filter(isFeatured)
/** True when `href` is the repository or play link of a game project. */
export const isGameHref = (href: string) => projects.some((p) => isFeatured(p) && p.links.some((l) => l.href === href))

export const chapters: Chapter[] = [
  {
    period: 'Dec 2026',
    role: 'BuildSift',
    company: 'Browser extension · Chromium, Firefox',
    points: ['Built per-site controls for third-party request blocking and a popup to inspect and compare page transfer sizes.', `Published ${buildSift.version} on Firefox Add-ons and Microsoft Edge Add-ons. The optional Skip Ad button acts on visible player controls when clicked.`],
    image: buildSift.image,
  },
  {
    period: 'Nov–Dec 2026',
    role: 'Drowned Bell',
    company: 'Soulslike · Unity, C#',
    points: ['A 2D soulslike in Unity: four chapters and twenty-nine rooms, enemies with readable wind-ups, checkpoints, unlockable shortcuts and four bosses that pick their attacks at random, so no two saves fight alike.', 'Game rules in plain C# with a headless test suite, plus an autopilot bot that plays the real build from start to finish for QA, pixel art, synthesised sound and save and continue.'],
    image: drownedBell.cover,
  },
  {
    period: 'Nov–Dec 2026',
    role: 'patchlint',
    company: 'Security tool · Python, PyPI',
    points: ['Built a security linter for Dockerfiles, GitHub Actions workflows and Docker Compose with fix guidance and SARIF output for GitHub code scanning.', 'Released 0.7.0 with a pre-commit hook, severity filtering and three new checks contributed by the community.'],
    image: '/media/projects/patchlint.jpg',
  },
  {
    period: 'Nov 2026',
    role: 'Packet Ghost',
    company: 'Stealth game · TypeScript, Canvas',
    points: ['Network infiltration on a seeded, validated graph with a deterministic fixed-step simulation.', 'ICE agents share an AI blackboard, run a hierarchical state machine and path with heat-weighted Dijkstra.'],
    image: '/media/games/packet-ghost.jpg',
  },
  {
    period: 'Nov 2026',
    role: 'Slingshot Salvage',
    company: 'Physics game · TypeScript, Canvas',
    points: ['Cyanotype-blueprint orbital salvage: tether pods, use gravity, tow them home.', 'Orbital physics, gravity-field visualisation and synthesised audio.'],
    image: '/media/games/slingshot-salvage.jpg',
  },
  {
    period: 'Oct 2026',
    role: 'Kinetic Courier',
    company: '3D game · TypeScript, Three.js',
    points: ['First-person grapple-hook time trial with a spring-damper rope and wall-runs.', 'Player state machine, EMP drones and ghost replay of your best run.'],
    image: '/media/games/kinetic-courier.jpg',
  },
  {
    period: 'Sep 2026',
    role: 'Cyber-Parry Arena',
    company: 'Action game · TypeScript, Canvas',
    points: ['Parry-driven arena combat: deflect rail shots, stun lunges, dash through lines.', 'Utility-AI enemies and a debug HUD for tuning.'],
    image: '/media/games/cyber-parry-arena.jpg',
  },
  {
    period: 'Aug 2026',
    role: 'Breach Protocol',
    company: 'Tactical game · TypeScript, Canvas',
    points: ['Turn-based room clearing where enemies telegraph their next move.', 'Exact-outcome previews, undo/redo and procedural art.'],
    image: '/media/games/breach-protocol.jpg',
  },
  {
    period: '2024 — Present',
    role: 'B.Sc. Informatics (Cyber Security)',
    company: 'Universitas Pelita Harapan',
    points: ['Network and system security, cryptography, web engineering.', 'Interactive computer graphics and game design.'],
  },
]

// The pictures are in public/media/photos/ (960 px wide, no metadata). A slide shows the first six of a tab.
export const galleryTabs: { id: string; label: string; items: GalleryItem[] }[] = [
  {
    id: 'city',
    label: 'City & night',
    items: [
      { title: 'Fogging the courtyard', cover: 'linear-gradient(135deg, #2a1a1a, #7a4a3a)', image: '/media/photos/fogging-the-courtyard.jpg', focus: 'center 72%' },
      { title: 'Underpass', cover: 'linear-gradient(135deg, #1a0b05, #a8501c)', image: '/media/photos/underpass.jpg', focus: 'center 30%' },
      { title: 'Night food cart', cover: 'linear-gradient(135deg, #0b1013, #c4562a)', image: '/media/photos/night-food-cart.jpg', focus: 'center 40%' },
      { title: 'Ice cream cat', cover: 'linear-gradient(135deg, #14301f, #c0392b)', image: '/media/photos/ice-cream-cat.jpg' },
      { title: 'Light trails', cover: 'linear-gradient(135deg, #07090d, #3a3f4a)', image: '/media/photos/light-trails.jpg', focus: 'center 65%' },
      { title: 'Concourse', cover: 'linear-gradient(135deg, #2b1c10, #8a5a30)', image: '/media/photos/concourse.jpg', focus: 'center 45%' },
    ],
  },
  {
    id: 'sky',
    label: 'Skies',
    items: [
      { title: 'Storm over the gas station', cover: 'linear-gradient(135deg, #07243a, #1c6a8a)', image: '/media/photos/storm-over-the-gas-station.jpg', focus: 'center 60%' },
      { title: 'Evening clouds', cover: 'linear-gradient(135deg, #3a2a14, #d99a4a)', image: '/media/photos/evening-clouds.jpg', focus: 'center 55%' },
      { title: 'Sunset over the city', cover: 'linear-gradient(135deg, #2a2210, #b8861f)', image: '/media/photos/sunset-over-the-city.jpg', focus: 'center 40%' },
    ],
  },
]
