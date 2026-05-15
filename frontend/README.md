# NeutriLens Cinematic Core

This repository contains the bare-metal frame animation engine for **NeutriLens**, an immersive AI culinary operating system experience.

## Project Evolution & Progress

The goal of this phase was to strip away all traditional "website" constraints and rebuild the foundation as a pure, performant cinematic canvas.

### 1. The Purge
*   **Removed the UI Layer:** All text, glassmorphism containers, HUD elements, floating widgets, and navigation bars were permanently removed.
*   **Removed Atmosphere Elements:** All `.cinematic-vignette`, light streaks, and particle systems (`ParticlesBackground.tsx`) were deleted.
*   **Removed CSS Bloat:** `globals.css` was rewritten from scratch to be a pure Tailwind CSS base with zero custom design tokens or animations.
*   **Removed Unused Files:** Deleted dead code, unused React hooks, and legacy configurations to keep the system pure.

### 2. The Frame Engine Refinement
*   **Consolidated Assets:** The raw image sequence was migrated into `frontend/frames/` for cleaner directory structure and better local route handling.
*   **Fixed Next.js App Router Compat:** Updated `app/api/frames/[...slug]/route.ts` to correctly await `params`, ensuring compatibility with Next.js 14.2+ and eliminating rendering warnings.
*   **Optimized Performance:** The `FrameCanvas` component was stripped of its startup loading panels and intervals. It now exists purely to fetch, cache, and draw frames to the WebGL context efficiently.
*   **Smooth Cinematic Scroll:** `HeroExperience` was reduced to a single container wrapping the canvas with an enormous `2000vh` height. This provides an incredibly smooth, continuous scroll-scrubbing timeline.

### 3. Current Architecture

The project now relies on three core files:
1.  **`app/page.tsx`**: Scans the `/frames` directory on the server and passes an ordered list of image URLs to the client.
2.  **`components/HeroExperience.tsx`**: Creates the `2000vh` scrollable container and mounts the canvas fixed to the viewport.
3.  **`components/FrameCanvas.tsx`**: The core engine. It manages a sliding window preload queue (`schedulePreload`) and uses `requestAnimationFrame` with a smooth inertia function (`0.035` interpolation factor) to draw the current frame to a `<canvas>` element based on scroll percentage.

## Next Steps
This clean slate provides the perfect, high-performance base layer. The next phase involves carefully introducing holographic UI overlays that respect the cinematic visual flow without blocking it.

## Getting Started

1.  Place your image sequence inside `/frames`.
2.  Run the development server:
```bash
npm run dev
```
3.  Scroll to control the cinematic timeline.
