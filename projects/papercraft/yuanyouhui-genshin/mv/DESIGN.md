# DESIGN — 园游会 × 原神

## Style Prompt
Warm, nostalgic summer-festival MV set in Genshin's Inazuma. Official character art and scenery stay un-pixelated; the "MV" feel comes from slow Ken Burns camera moves, color grading that travels from mint daylight → amber dusk → indigo night, soft procedural particles (petals, fireflies, paper lanterns, fireworks), and lyrics written onto in-world objects (wooden plaques, noren banners, speech bubbles, balloons, ema boards) in brush/serif Chinese type, revealed character by character.

## Colors
- `#F3A953` amber — dusk light, highlights, glow
- `#D8452E` vermilion — Yoimiya, lanterns, seals
- `#F7EEDC` washi cream — paper, plaques, lyric ink on dark
- `#1C2347` indigo night — night canvas, lyric ink on light
- `#8FD3BE` mint — daytime accent

## Typography
- Display / title: "Ma Shan Zheng" (brush)
- Lyrics: "Noto Serif SC" 600

## Motion
Calm and lyrical. Entrances 0.6–1.2s, `power2.out` / `sine.inOut` / `back.out(1.4)` for playful props. Camera drift is constant and slow. Transitions are blur crossfades or light-leak dips, never hard cuts.

## What NOT to Do
- No pixel-art filters or mosaic effects.
- No neon / saturated blue UI colors; no generic sans fonts.
- Don't cover character faces with lyrics.
- No hard cuts between scenes.
- Don't upscale the 640px scenery to full bleed sharp — frame it as a card over a blurred fill.
