# CloudNausor design system

## Idea

The logo's cloud is the centre of the site: a glossy 3D version of it, linked to the platforms CloudNausor works with. The site belongs to the same family as ViryCloud (Manrope, sculptural product scenes, tinted cards) but has its own night-navy and sky-blue identity.

## Colour

Tokens are in `src/styles/sky/base.css`.

| Token              | Value                           | Use                                                  |
| ------------------ | ------------------------------- | ---------------------------------------------------- |
| Night / Navy       | `#0f1d3f` / `#0a1736`           | Headings, hero, talent section, closing band, footer |
| Deep               | `#0b6aa8`                       | Links, labels, second heading line on light          |
| Glow               | `#63c8f7`                       | Second heading line and main action on navy          |
| Sky                | `#3ea9db`                       | Active states and focus (never body text)            |
| Haze               | `#f3f8fc`                       | Quiet section backgrounds                            |
| Lilac, mint, peach | `#efecfd`, `#e3f5ee`, `#fff0e4` | Division, product and industry cards only            |
| Sun                | `#ffb73b`                       | Shared working time in the planner only              |
| Text               | `#4f5e7b`                       | Body copy                                            |

## Type

Manrope throughout. Section headings are two short lines, the second in colour (`title` and `accent` in the content files).

| Role | Size         |
| ---- | ------------ |
| H1   | 33px to 56px |
| H2   | 28px to 42px |
| H3   | 20px         |
| Lead | 17px to 18px |
| Body | 16px         |

## Components

- **Logo cloud** (`src/animations/LogoCloud.tsx`, `LogoCloudScene.tsx`): the 3D scene. A still image of it shows first, and stays for visitors with reduced motion or no graphics card. three.js is not downloaded for them. The scene stops itself if frames run slowly. It opens in the still image's exact pose and fades in, so capture the still image again after any change to the shape, camera or lighting.
- **Art** (`Art.tsx`): decorative scenes for divisions, products, inner-page heroes and the closing section, hidden from assistive technology. They do not depict customers or results.
- **Sheets** (`Visuals.tsx`, `src/content/examples.ts`): sample documents, always labelled "Example".
- **Overlap planner** (`OverlapPlanner.tsx`, `src/lib/working-day.ts`): a 24-hour dial on the staffing and dedicated-team pages. The outer ring is the client's day, the inner ring India's, and amber is shared time. Offsets come from the browser's time-zone data. The sentence below the chart carries the same information for assistive technology.
- **Service tabs**: arrow, Home and End key support.

## Motion

Pages have slow looping motion in the hero, cards and closing scene, where people circle the logo cloud. Reduced-motion preferences stop all of it. The owner asked for no visible pause button, so WCAG 2.2.2 (Pause, Stop, Hide) is not fully met. Scenes stop rendering off screen.
