<script setup lang="ts">
import { CHALLENGES, OPEN_TRACKS, PLATFORM_LABEL, PLATFORM_URL } from '../lib/event'

// "Before you start": combined logistics bento slide.
// Left: codex-events.com QR code for agenda, tracks and credits.
// Middle & right: the 4 challenges (Area 1 to Area 4) and 2 open build tracks (Area 5 and Area 6).
// Bottom: animated community motto ribbon.
const MOTTO = ['Be friendly,', 'be respectful,', 'build cool things!']
</script>

<template>
  <div class="start-bento">
    <div class="start-top">
      <section class="bento-card qr-card" style="--group: 0">
        <h2>Event hub</h2>
        <div class="qr-frame">
          <QrCode class="qr-svg" :url="PLATFORM_URL" />
        </div>
        <div class="qr-meta">
          <strong>{{ PLATFORM_LABEL }}</strong>
          <p>Agenda, tracks &amp; credits</p>
        </div>
      </section>

      <section class="bento-card tracks-card" style="--group: 1">
        <h2>Challenges</h2>
        <div class="route-grid">
          <template v-for="(challenge, index) in CHALLENGES" :key="challenge.name">
            <span class="route-badge" :style="{ '--order': index }">{{ index + 1 }}</span>
            <span class="route-name" :style="{ '--order': index }">{{ challenge.name }}</span>
            <span class="route-arrow" :style="{ '--order': index }" />
            <span class="route-sign" :style="{ '--order': index }">{{ challenge.rooms.join(' + ') }}</span>
          </template>
        </div>
      </section>

      <section class="bento-card tracks-card" style="--group: 2">
        <h2>Open build tracks</h2>
        <div class="route-grid is-open-grid">
          <template v-for="(track, index) in OPEN_TRACKS" :key="track.name">
            <span class="route-badge is-open" :style="{ '--order': index + 4 }">
              <ph-code-bold v-if="index === 0" /><ph-lightbulb-fill v-else />
            </span>
            <span class="route-name" :style="{ '--order': index + 4 }">{{ track.name }}</span>
            <span class="route-arrow" :style="{ '--order': index + 4 }" />
            <span class="route-sign" :style="{ '--order': index + 4 }">{{ track.rooms.join(' + ') }}</span>
          </template>
        </div>
      </section>
    </div>

    <p class="start-motto">
      <span class="motto-sheen" aria-hidden="true" />
      <span v-for="(part, index) in MOTTO" :key="part" class="motto-part" :style="{ '--order': index }">{{ part }}</span>
    </p>
  </div>
</template>

<style scoped>
.start-bento {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: calc(14 * var(--pt));
  padding-bottom: calc(18 * var(--pt));
}

.start-top {
  flex: 1;
  display: grid;
  grid-template-columns: 0.88fr 1.48fr 1.04fr;
  gap: calc(14 * var(--pt));
}

.bento-card {
  display: flex;
  flex-direction: column;
  padding: calc(18 * var(--pt)) calc(18 * var(--pt));
  border-radius: calc(20 * var(--pt));
  border: 1px solid var(--deck-line);
  background: linear-gradient(180deg, #ffffff 0%, var(--deck-panel) 100%);
  animation: deck-rise 700ms var(--deck-ease-out) both;
  animation-delay: calc(120ms + var(--group) * 140ms);
}

.bento-card h2 {
  margin: 0 0 calc(12 * var(--pt)) 0;
  font-size: calc(13.5 * var(--pt));
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--codex-fg-muted);
}

/* QR card */

.qr-card {
  align-items: center;
  justify-content: space-between;
  text-align: center;
}

.qr-card h2 {
  align-self: flex-start;
  margin-bottom: 0;
}

.qr-frame {
  padding: calc(11 * var(--pt));
  border-radius: calc(16 * var(--pt));
  background: #ffffff;
  border: 1px solid rgba(52, 66, 224, 0.14);
  box-shadow: var(--deck-shadow);
  animation: deck-pop 700ms var(--deck-ease-spring) 280ms both;
}

.qr-svg {
  display: block;
  width: calc(132 * var(--pt));
}

.qr-meta strong {
  display: block;
  font-size: calc(19 * var(--pt));
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--codex-fg);
}

.qr-meta p {
  margin: calc(3 * var(--pt)) 0 0 0;
  font-size: calc(13.5 * var(--pt));
  font-weight: 500;
  color: var(--codex-fg-muted);
}

/* Route grids */

.route-grid {
  flex: 1;
  display: grid;
  grid-template-columns: auto 1fr calc(24 * var(--pt)) auto;
  align-items: center;
  align-content: space-evenly;
  column-gap: calc(10 * var(--pt));
  row-gap: calc(10 * var(--pt));
}

.route-badge,
.route-name,
.route-sign {
  animation: deck-rise 560ms var(--deck-ease-out) both;
  animation-delay: calc(380ms + var(--order) * 110ms);
}

.route-badge {
  width: calc(32 * var(--pt));
  height: calc(32 * var(--pt));
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--codex-accent-soft);
  color: var(--codex-accent);
  font-size: calc(16 * var(--pt));
  font-weight: 700;
}

.route-badge.is-open {
  background: #f1e9ff;
  color: var(--codex-grad-3);
}

.route-name {
  font-size: calc(16 * var(--pt));
  font-weight: 600;
  letter-spacing: -0.015em;
  line-height: 1.18;
  color: var(--codex-fg);
}

.is-open-grid .route-name {
  font-size: calc(17 * var(--pt));
}

.route-arrow {
  position: relative;
  height: calc(2 * var(--pt));
  border-radius: calc(1 * var(--pt));
  background: var(--codex-accent);
  transform-origin: left center;
  animation: route-arrow-draw 460ms var(--deck-ease-out) both;
  animation-delay: calc(520ms + var(--order) * 110ms);
}

.route-arrow::after {
  content: '';
  position: absolute;
  right: 0;
  top: 50%;
  width: calc(7 * var(--pt));
  height: calc(7 * var(--pt));
  border-top: calc(2 * var(--pt)) solid var(--codex-accent);
  border-right: calc(2 * var(--pt)) solid var(--codex-accent);
  translate: 0 -50%;
  rotate: 45deg;
}

@keyframes route-arrow-draw {
  from {
    transform: scaleX(0);
    opacity: 0;
  }
  to {
    transform: none;
    opacity: 1;
  }
}

.route-sign {
  min-width: calc(74 * var(--pt));
  padding: calc(7 * var(--pt)) calc(12 * var(--pt));
  border-radius: calc(11 * var(--pt));
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, var(--codex-grad-2), var(--codex-grad-3));
  color: #ffffff;
  font-size: calc(15.5 * var(--pt));
  font-weight: 700;
  letter-spacing: -0.01em;
  white-space: nowrap;
  box-shadow: 0 calc(6 * var(--pt)) calc(14 * var(--pt)) rgba(52, 66, 224, 0.24);
  animation-delay: calc(640ms + var(--order) * 110ms);
}

/* Animated motto ribbon */

.start-motto {
  position: relative;
  overflow: hidden;
  display: flex;
  justify-content: center;
  gap: calc(12 * var(--pt));
  margin: 0;
  padding: calc(16 * var(--pt)) calc(20 * var(--pt));
  border-radius: calc(18 * var(--pt));
  background: linear-gradient(120deg, var(--codex-grad-2), var(--codex-grad-3));
  color: #ffffff;
  font-size: calc(26 * var(--pt));
  font-weight: 600;
  letter-spacing: -0.02em;
  box-shadow: 0 calc(12 * var(--pt)) calc(28 * var(--pt)) rgba(52, 66, 224, 0.22);
  animation: deck-rise 700ms var(--deck-ease-out) 620ms both;
}

.motto-sheen {
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, transparent 25%, rgba(255, 255, 255, 0.16) 50%, transparent 75%);
  transform: translateX(-100%);
  animation: motto-sweep 5.5s ease-in-out 1.8s infinite;
  pointer-events: none;
}

@keyframes motto-sweep {
  0%, 35% {
    transform: translateX(-100%);
  }
  70%, 100% {
    transform: translateX(100%);
  }
}

.motto-part {
  position: relative;
  animation: deck-pop 560ms var(--deck-ease-spring) both;
  animation-delay: calc(1050ms + var(--order) * 320ms);
}
</style>
