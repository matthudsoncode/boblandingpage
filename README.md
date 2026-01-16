# Bob.The.Buildas

A pixel-themed portfolio landing page built with Next.js, featuring a mandatory intro animation and retro aesthetics.

## 🎮 Features

- **Mandatory Intro Animation**: Every visit to the homepage triggers a pixel-perfect intro sequence
  - Bob hammering sprite animation
  - Block transitions (intact → cracked → broken)
  - Debris particle effects
  - Smooth fade reveal to landing page
  - Respects `prefers-reduced-motion` for accessibility
- **Pixel-Perfect Design**: Integer scaling and crisp pixel rendering throughout
- **Session-Only Sound**: Auto-try audio on load (with silent failure), toggle to retry, no persistence
- **Responsive**: Works on desktop and mobile with centered sprites and no layout shift
- **Minimalist**: No database, auth, or API routes - just a clean landing page

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm (or pnpm)
- Modern browser with ES6+ support

### Installation

```bash
# Installnpm install
# or
pnpm install
```

### Development

```bash
# Start dev server
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm run start
```

## 📁 Project Structure

```
boblandingpage/
├── app/
│   ├── layout.tsx          # Root layout (server component)
│   ├── page.tsx            # Home page (client component with sound state)
│   ├── projects/
│   │   └── page.tsx        # Projects page (placeholder)
│   └── globals.css         # Global styles, animations, scanlines
├── components/
│   ├── IntroOverlay.tsx    # Mandatory intro animation (state machine)
│   ├── Header.tsx          # Header with navigation + sound toggle
│   ├── Footer.tsx          # Footer with social links
│   ├── SoundToggle.tsx     # Sound mute/unmute button
│   └── ProjectsGrid.tsx    # Project cards grid
├── lib/
│   └── sound/
│       └── SoundController.ts  # Safe audio wrapper
├── data/
│   └── projects.ts         # Placeholder project data (3 cards)
├── public/
│   ├── sprites/            # Sprite assets (see below)
│   └── sfx/                # Audio assets (see below)
└── README.md
```

## 🎨 Assets

### Sprite Assets (`public/sprites/`)

The intro animation requires 4 sprite images. **Missing files are handled gracefully** (no crashes).

#### Required Files

| Filename | Purpose | Dimensions | Notes |
|----------|---------|------------|-------|
| `bob_hammer.png` | Bob hammering sprite sheet | 512×64 (8 frames @ 64×64 each) | Horizontal strip, 8-frame loop |
| `block_intact.png` | Undamaged block | 64×64 | Transparent background |
| `block_cracked.png` | Partially damaged | 64×64 | Transparent background |
| `block_broken.png` | Fully broken | 64×64 | Transparent background |

#### Sprite Guidelines

- **Format**: PNG with transparency
- **Pixel Art**: Use clean edges, no anti-aliasing
- **Integer Scaling**: Sprites are scaled 2x-4x via CSS for crispy pixels
- **CSS**: `image-rendering: pixelated` is automatically applied
- **Fallback**: If files are missing, animation continues (blocks may appear as broken image icons)

---

### Audio Assets (`public/sfx/`)

Sound effects for intro animation. **Missing files are handled gracefully** (silent no-op).

#### Required Files

| Filename | Purpose | Format | Duration |
|----------|---------|--------|----------|
| `hammer.wav` | Hammer hit sound | WAV or MP3 | < 1s |
| `break.wav` | Block break sound | WAV or MP3 | < 1s |

#### Audio Guidelines

- **Format**: WAV recommended (better browser compatibility), MP3 also supported
- **Volume**: Keep moderate (controller defaults to 0.4 volume)
- **Autoplay**: Will auto-try on page load but silently fail if browser blocks (expected behavior)
- **User Interaction**: Clicking sound toggle (🔇 → 🔊) retries playback
- **Fallback**: Missing audio files don't crash - sounds simply won't play

---

## 🎛️ Configuration

### Animation Timing

Edit timing constants in `components/IntroOverlay.tsx`:

```typescript
const TIMING = {
  PRELOAD_TIMEOUT: 2000,      // Max image preload wait
  HAMMER_DURATION: 1200,       // Hammer animation phase
  HAMMER_HIT_INTERVAL: 400,    // Sound callback interval
  CRACK_DELAY: 200,            // Intact → Cracked transition
  BREAK_DELAY: 300,            // Cracked → Broken transition
  DEBRIS_DURATION: 800,        // Debris fall animation
  FADE_DURATION: 500,          // Overlay fade out
  REDUCED_MOTION_FADE: 300,    // Quick fade for accessibility
};
// Total: ~3.0 seconds
```

### Sound Paths

Edit sound paths in `app/page.tsx`:

```typescript
const SOUND_PATHS = {
  hammer: '/sfx/hammer.wav',
  break: '/sfx/break.wav',
};
```

### Project Cards

Edit placeholder projects in `data/projects.ts`:

```typescript
export const projects: ProjectCard[] = [
  {
    id: "project-1",
    title: "Project Alpha",
    description: "Coming soon",
    status: "coming-soon",
  },
  // ... exactly 3 cards total
];
```

---

## ♿ Accessibility

- **Keyboard Navigation**: All interactive elements are keyboard accessible
- **ARIA Labels**: Sound toggle and links have descriptive labels
- **Reduced Motion**: Animation respects `prefers-reduced-motion: reduce`
  - Skips to quick fade (300ms)
  - No hammering or debris animation
- **No Layout Shift**: Intro overlay uses fixed positioning, landing content pre-rendered

---

## 🧪 Testing

### Manual Checks

1. **Intro Animation**:
   - Visit `/` → intro should play every time
   - Time with stopwatch → should complete in ~3 seconds
   - Check for layout shift → none expected

2. **Sound**:
   - Default state → muted (🔇)
   - Click toggle → changes to 🔊, test sound plays
   - Refresh page → resets to muted

3. **Responsiveness**:
   - Desktop (1920×1080) → sprites centered
   - Mobile (375×667) → sprites centered, no overflow

4. **Accessibility**:
   - Enable `prefers-reduced-motion` → quick fade only
   - Tab through navigation → all links/buttons focusable

### Build Verification

```bash
# Lint check (if configured)
npm run lint

# Production build
npm run build

# Should succeed with no errors
# Minor ESLint warnings acceptable (documented in previous prompts)
```

---

## 📝 Notes

### Design Constraints

- **Minimal Dependencies**: No heavy animation libraries or external APIs
- **No Persistence**: Sound preference and state are session-only (resets on refresh)
- **Pixel Theme**: Maintained throughout via integer scaling and crisp rendering
- **No Layout Shift**: Fixed positioning and pre-rendered content ensure stable UX

### Known Limitations

- **Audio Autoplay**: Browser policies block auto-play; user must click sound toggle to hear sounds
- **Asset Placeholders**: Generated placeholder sprites are included; replace with production assets
- **No Database**: Project data is static in `data/projects.ts`

---

## 🔗 Links

- **GitHub**: [github.com/matthudsoncode](https://github.com/matthudsoncode)
- **Instagram**: [instagram.com/mattthewhudson](https://www.instagram.com/mattthewhudson/)

---

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI**: React 19, TypeScript
- **Styling**: Tailwind CSS, custom pixel CSS
- **Font**: Press Start 2P (Google Fonts)
- **Deployment**: Vercel-ready

---

## 📄 License

This project is for portfolio purposes.
