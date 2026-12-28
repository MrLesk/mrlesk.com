# Morph and Prism for Slidev talks

**Choose each transition by hand.** Compare the last click of one slide with the first
frame of the next. Use **Morph** for a shared object, **Prism** for a change of topic or
speaker, and the deck’s usual transition elsewhere.

## Morph · follow one object

What should the audience keep looking at? In Linz, the blue Build block on slide 6 becomes
a banner on 7, then fills the background on 8. On 8 → 9, “time” moves while “Build”
changes to “Presentation”.

Set [`transition: view-transition`](https://sli.dev/guide/animations#view-transition-api)
in the **outgoing slide’s** settings between `---`. In `style.css`, give the two elements the same name, once per
visible slide. This example expands a thumbnail into a full photo.

```css
.gallery .market-photo,
.detail .market-photo {
  view-transition-name: market-photo;
}

::view-transition-group(market-photo) {
  animation-duration: 760ms;
  animation-timing-function: cubic-bezier(.22, 1, .36, 1);
}
```

Fade changing labels separately so words stay upright. Skip delayed entrances on
matched objects or the browser may capture a blank.

## Prism · mark a change of scene

Between slides 4 and 5 in Linz, a curved strip of light introduces the next speaker.
Use the deck’s colours, blur only the edge and reverse the sweep when going back.

To mix custom Prism and Morph transitions, adapt the Linz code.

1. In [`useMotion.ts`](codex/build-december-linz-2026/motion/useMotion.ts), replace the URL
   switch and `pair()` list with your choices, e.g. `prism` for 4 ↔ 5 and `morph` with
   `ribbon` for 6 ↔ 7. Let Slidev handle other slides and clicks.
2. Call `useMotion(router)` from the [global layer](codex/build-december-linz-2026/global-top.vue)
   in audience view. Keep `fade` as fallback. Leave Slidev’s built-in view transition off
   for these pairs.
3. Keep the shared capture and Prism rules in [`transitions.css`](codex/build-december-linz-2026/motion/transitions.css).
   Drive both `shape()` curves with `--linz-progress` and `linz-travel`. Scope each Morph
   match to its pair, e.g. `:active-view-transition-type(ribbon)`.

## Rehearse

Run `bun run dev` in the [Linz deck](codex/build-december-linz-2026/README.md#motion-lab).
Try [Morph on 6 → 7 → 8 → 9](http://localhost:3030/6?motion=morph&lab) and
[Prism on 4 → 5](http://localhost:3030/4?clicks=6&motion=prism&lab).
**Scrub** through the midpoint for double text or blurry images. Test both directions,
rapid clicks, presenter view, exports and Reduce Motion.
