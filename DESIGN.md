# Design Brief

## Direction
Cinematic Real Estate Showcase — premium trust-focused experience with immersive animations, parallax layers, and refined gold accents signaling professionalism.

## Tone
Restrained elegance with cinematic motion. GPU-optimized animations (transform, opacity only) guide attention without distraction. 80% neutral (creams/whites/charcoals), 20% gold highlights on interactive elements.

## Differentiation
Ken Burns parallax hero + animated property cards with hover zoom + scroll progress bar + custom cursor (desktop) + hover lift cards with gold glow + mobile sticky CTA bar create a cohesive cinematic experience rarely seen in real estate.

## Color Palette

| Token              | OKLCH            | Role                                      |
|--------------------|------------------|-------------------------------------------|
| background         | 0.972 0.008 75   | Warm cream page background                |
| foreground         | 0.14 0.005 0     | Deep charcoal text                        |
| card               | 1.0 0.0 0        | Pure white property cards                 |
| primary (gold)     | 0.72 0.14 78     | CTA buttons, accents, glow on hover       |
| secondary          | 0.94 0.008 75    | Section backgrounds, light surfaces       |
| muted              | 0.86 0.012 75    | Input borders, subtle dividers            |
| accent (gold)      | 0.72 0.14 78     | Icon animations, hover highlights, glow   |
| destructive        | 0.55 0.22 25     | Error states (reserved)                   |

## Typography

- Display: Montserrat (headings, hero), Space Grotesk (section headers for cinematic feel)
- Body: Inter (paragraphs, labels), General Sans (alternative elegant body)
- Scale: Hero 6xl–7xl bold tracking-tight, h2 5xl bold tracking-tight, label sm font-semibold uppercase, body base–lg

## Elevation & Depth

Layered surfaces with soft shadows on cards. Header has 1px gold border. Hero has gradient overlay + parallax background. Sections alternate white/cream. Hover elevates cards via transform (never shadow lift). Gold glow on hover adds depth without visual noise.

## Structural Zones

| Zone              | Background    | Border               | Motion/Notes                    |
|-------------------|---------------|----------------------|---------------------------------|
| Header/Nav        | card (white)  | bottom 1px gold      | Sticky, minimal chrome          |
| Hero Section      | background    | gradient overlay      | Parallax Ken Burns, text reveals |
| Property Cards    | card (white)  | hover: thin gold      | Hover zoom 1.05, price counter  |
| Trust/Approach    | white/cream   | hover: gold glow      | Hover lift 8px, icon animate    |
| CTA Section       | gold gradient | —                     | Animated bg, WhatsApp pulse     |
| Mobile Sticky Bar | card (white)  | top 1px muted         | Call + WhatsApp, fixed bottom   |
| Footer            | foreground    | top 1px muted         | Dark charcoal with light text   |

## Spacing & Rhythm

Section gaps 4rem (md:6rem). Card grids 1.5rem gaps. Micro-spacing 0.5rem–1rem. Generous whitespace maintains trust. Staggered animations (200ms intervals) on entrance reveals.

## Component Patterns

- Buttons: Gold solid for primary (CTAs), outline for secondary. Hover: smooth 0.3s transition, no jank.
- Cards: Rounded 6px, white background, soft shadow. Hover: border-color transition + scale 1.05 + price counter animation.
- Section headers: Montserrat bold, 2px gold underline, uppercase label above.
- Icons: Scale 1.1 on hover, fade-in on entrance, glow effect on trust cards.

## Motion

- Entrance: Hero text slides up + fades (staggered 0-200ms), property cards fade-in on scroll with 200ms stagger, trust cards cascade.
- Hover: Card zoom (0.4s), border transition (0.25s), icon scale (0.3s), trust card lift (8px, 0.4s).
- Parallax: Ken Burns zoom on hero (20s infinite), hero background slower than foreground on scroll.
- Decorative: Scroll progress bar fills as page scrolls (gold gradient), animated CTA background (subtle movement).

## Constraints

- Gold used ONLY on CTAs, section headers, hover states, glow effects—never floods background
- All animations GPU-optimized (transform, opacity)—no layout thrashing
- Entrance animations use stagger to prevent jarring load
- Custom cursor only on desktop (hover: fine + pointer: fine media query)
- Mobile sticky bar hidden on desktop, visible below sm breakpoint
- High contrast maintained (foreground on background ≥ 0.7 lightness difference)
- Min 6px border-radius for warmth

## Signature Detail

Ken Burns parallax hero (slow 20s zoom) + staggered animated text reveals + scroll progress bar in gold gradient create a cinematic, premium feel while maintaining trust through restrained gold usage and clean typography. This transforms a static layout into an immersive experience without distraction.

## Animation Utilities (Tailwind)

- `.card-zoom-hover` — hover zoom 1.05 + lift 4px
- `.card-lift-glow:hover` — lift 8px + gold glow shadow
- `.hero-fade-in` — fade-in 0.8s
- `.hero-slide-up` — slide-up + fade 0.7s
- `.card-slide-up` — card entrance stagger 0.6s
- `.icon-scale-hover:hover` — scale 1.1
- `.scroll-progress` — gold gradient progress bar
