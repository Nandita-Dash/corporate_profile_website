# Design system

## Visual language

- Paper `#F5F4EF`: primary page background.
- Ink `#111614`: type, navigation and dark sections.
- Moss `#20362F`: depth and editorial visual blocks.
- Lime `#D9FF61`: primary action/highlight.
- Ember `#FF724D`: restrained emphasis.
- Fog `#DEDFD9`: neutral media background.

Typography uses a strong display face for headlines and a clean sans-serif for interface text. The CSS variables are intentionally easy to swap for licensed brand fonts later.

Spacing follows a compact 8px rhythm. Content is capped at 1180px. Breakpoints are mobile-first: base/mobile, `md` at 768px for tablet/desktop composition, with flexible type using `clamp()` for large displays.

Buttons are pill-shaped, high contrast, and use subtle translate-on-hover. Cards use 16–32px corner radii, quiet borders, and motion that remains useful rather than decorative. `prefers-reduced-motion` can be added globally if motion is expanded.
