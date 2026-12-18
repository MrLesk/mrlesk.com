<script setup lang="ts">
import type { SceneName } from '../lib/news'
import ChatWorkMerge from './ChatWorkMerge.vue'
import TennisRally from './TennisRally.vue'
import astra from '../openai/astra.mp4'
import stars from '../openai/astra-63.webp'
import skydive from '../openai/skydive.mp4'
import dock from '../openai/skydive-dock.png'
import court from '../openai/tennis-rally.webp'
import picker from '../openai/persistent-mode.webp'
import stillPicker from '../openai/persistent-mode-poster.webp'
import tram from '../linz/poestlingbergbahn.webp'
import festival from '../linz/pflasterspektakel.webp'
import museum from '../linz/ars-electronica.webp'
import market from '../linz/christkindlmarkt.webp'

defineProps<{ name: SceneName, live: boolean, thumbnail?: boolean }>()

const codexIcon = import.meta.env.BASE_URL + 'codex-logo-static.png'

const postcards = [
  { art: tram, month: 'Apr', name: 'Pöstlingbergbahn' },
  { art: festival, month: 'Jul', name: 'Pflasterspektakel' },
  { art: museum, month: 'Sep', name: 'Ars Electronica' },
  { art: market, month: 'Dec', name: 'Christkindlmarkt' },
]

const films = {
  astra: { src: astra, poster: stars },
  skydive: { src: skydive, poster: dock },
}
</script>

<template>
  <div class="scene" :class="name" :aria-hidden="name !== 'decision' || thumbnail">
    <template v-if="name === 'astra' || name === 'skydive'">
      <video
        v-if="live" class="art" :src="films[name].src" :poster="films[name].poster"
        playsinline autoplay muted loop
      />
      <img v-else class="art" :src="films[name].poster" alt="">
    </template>

    <img v-else-if="name === 'rally' && thumbnail" class="art" :src="court" alt="">
    <TennisRally v-else-if="name === 'rally'" :live="live" />

    <img v-else-if="name === 'codex' && thumbnail" class="codex-icon" :src="codexIcon" alt="">
    <template v-else-if="name === 'codex'">
      <img class="picker" :src="live ? picker : stillPicker" alt="">
      <span class="settings">Settings → General → Persistent mode</span>
    </template>

    <ChatWorkMerge v-else-if="name === 'chat'" :live="live" :thumbnail="thumbnail" />

    <template v-else-if="name === 'clock'">
      <svg class="dial" viewBox="0 0 400 400">
        <line
          v-for="i in 120" :key="i" x1="200" x2="200" y1="8" :y2="i % 5 ? 19 : 38"
          :transform="'rotate(' + i * 3 + ' 200 200)'"
        />
      </svg>
      <div class="duration"><span>Up to</span><strong>24h</strong><span>per turn</span></div>
    </template>

    <svg v-else-if="name === 'agent' && thumbnail" class="check" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="5">
      <path d="M88 46a38 38 0 1 1-12-24l8 9M84 9v22H62" />
      <path d="m32 50 12 12 24-25" />
    </svg>
    <div v-else-if="name === 'agent'" class="checks">
      <div><small>Goal</small>Make the room easy to find.</div>
      <div><small>First check</small>MT127 is buried in the FAQ.</div>
      <div><small>After revision</small>MT127 is next to the title.</div>
    </div>

    <div v-else-if="name === 'windows'" class="savings">
      <div><span>2 hours</span><strong>30% off</strong></div>
      <div><span>8 hours</span><strong>40% off</strong></div>
    </div>

    <div v-else-if="name === 'images'" class="prints" :class="{ reveal: live }">
      <figure v-for="card in postcards" :key="card.name">
        <img :src="card.art" alt="">
        <figcaption v-if="!thumbnail">{{ card.name }} <span>{{ card.month }}</span></figcaption>
      </figure>
    </div>

    <template v-else-if="name === 'decision'">
      <img class="art" :src="market" alt="The Christmas market on Hauptplatz in Linz">
      <dl v-if="!thumbnail" class="tags" :class="{ reveal: live }">
        <div class="sky"><dt>Time of day</dt><dd>Evening</dd></div>
        <div class="stalls"><dt>Event</dt><dd>Christmas market</dd></div>
        <div class="snow"><dt>Season</dt><dd>Winter</dd></div>
      </dl>
    </template>
  </div>
</template>

<style scoped>
.scene {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  container-type: inline-size;
  overflow: hidden;
  display: grid;
  place-items: center;
  font-weight: 500;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.astra { background: #070e17; }
.skydive { background: #6bcafa; }
.codex { background: #385ed6 url('../openai/codex-wallpaper.webp') center / cover; }

.codex-icon { width: 57%; }

.picker {
  width: 88%;
  border-radius: 3cqw;
  box-shadow: 0 4cqw 10cqw -2cqw #11153e45, 0 0.6cqw 1cqw #0001;
}

.settings {
  position: absolute;
  top: 73%;
  color: white;
  font-size: 3.4cqw;
}

.clock {
  background: #d6ff4b;
  color: #17290f;
}

.dial {
  position: absolute;
  width: 88%;
  stroke: currentColor;
  stroke-width: 1.8;
  animation: turn 120s linear infinite;
}

.duration {
  display: grid;
  justify-items: center;
  font-size: 4.5cqw;
}

.duration strong {
  font-size: 26cqw;
  letter-spacing: -0.07em;
  font-weight: 500;
}

.agent {
  background: #d9cdff;
  color: #2f1e62;
}

.check { width: 74%; }

.checks {
  width: 80%;
  font-size: 5.3cqw;
}

.checks div {
  padding: 5cqw 0;
  animation: deck-rise 500ms var(--deck-ease-out) both;
}

.checks div + div {
  border-top: 1px solid #34256944;
  animation-delay: 550ms;
}

.checks div:last-child { animation-delay: 1100ms; }

.checks small {
  display: block;
  font-size: 3.5cqw;
  margin-bottom: 1.3cqw;
  color: #6546ad;
}

.windows {
  background: #ff6a3d;
  color: #351605;
}

.savings {
  width: 82%;
  font-size: 5cqw;
}

.savings div {
  padding: 5cqw 0;
}

.savings div + div { border-top: 1px solid #35160577; }

.savings strong {
  display: block;
  font-weight: 500;
  font-size: 19cqw;
  letter-spacing: -0.07em;
}

.images { background: #e6e2d9; }

.prints {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(2, 40%);
  place-content: center;
  gap: 3cqw 4.7cqw;
}

.prints figure {
  margin: 0;
  padding: 1.35cqw;
  background: #fffefa;
  box-shadow: 0 1cqw 2.8cqw #37221a33, 0 0.1cqw 0.3cqw #37221a1a;
  rotate: -4deg;
}

.prints.reveal figure { animation: deck-rise 550ms var(--deck-ease-out) both; }
.prints figure:nth-child(2) { rotate: 3deg; animation-delay: 180ms; }
.prints figure:nth-child(3) { rotate: 1.5deg; animation-delay: 360ms; }
.prints figure:last-child { rotate: -2.5deg; animation-delay: 540ms; }

.prints img {
  width: 100%;
  aspect-ratio: 1;
}

.prints figcaption {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: 1.25cqw 0.6cqw 0;
  font-size: 3cqw;
  font-weight: 550;
  letter-spacing: -0.035em;
  color: #24211e;
}

.prints span {
  font-size: 2.3cqw;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #685e55;
}

.decision { background: #10366a; }

.tags {
  position: absolute;
  inset: 0;
  margin: 0;
}

.tags div {
  position: absolute;
  padding: 2.4cqw 3.1cqw 2.6cqw;
  border-radius: 2.6cqw;
  background: white;
  color: #161616;
  box-shadow: 0 1cqw 4cqw #10204142;
  line-height: 1.05;
}

.tags dt { font-size: 3.1cqw; color: #585858; }

.tags dd {
  margin: 0.7cqw 0 0;
  font-size: 4.7cqw;
  font-weight: 600;
  letter-spacing: -0.035em;
}

.tags .sky { top: 7%; right: 9%; --x: 74%; --length: 8cqw; --delay: 450ms; }
.tags .stalls { top: 39%; left: 5%; --x: 20%; --length: 11cqw; --delay: 1200ms; }
.tags .snow { bottom: 8%; right: 7%; --x: -9cqw; --delay: 1950ms; }

.tags div::before, .tags div::after {
  content: '';
  position: absolute;
  background: white;
  left: var(--x);
  top: 100%;
  width: 0.36cqw;
  height: var(--length);
  transform: translateX(-50%);
  box-shadow: 0 0 0.6cqw #11234360;
}

.tags div::after {
  width: 2.2cqw;
  height: 2.2cqw;
  top: calc(100% + var(--length));
  transform: translate(-50%, -50%);
  border-radius: 50%;
  box-shadow: 0 0 0 0.85cqw #ffffff68, 0 0.2cqw 0.6cqw #07254e77;
}

.tags .snow::before {
  top: 50%;
  width: 9cqw;
  height: 0.36cqw;
  transform: translateY(-50%);
}

.tags .snow::after { top: 50%; }

.tags.reveal div {
  animation: deck-rise 550ms var(--deck-ease-out) var(--delay) both;
}

@keyframes turn {
  to { transform: rotate(360deg); }
}

@container (width < 240px) {
  .scene .art { inset: 0; height: 100%; }
  .settings, .duration span { display: none; }
  .duration strong { font-size: 31cqw; }
  .savings { width: 74%; font-size: 8.5cqw; }
  .savings strong { font-size: 21cqw; }
  .dial { animation: none; }
}

@media (prefers-reduced-motion: reduce) {
  .dial, .checks div, .tags.reveal div { animation: none; }
}
</style>
