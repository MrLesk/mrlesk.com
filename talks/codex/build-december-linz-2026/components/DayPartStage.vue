<script setup lang="ts">
import { computed } from 'vue'
import { useNow } from '../composables/useNow'
import { useSlideSteps } from '../composables/useSlideSteps'
import { AGENDA, PLATFORM_LABEL, PLATFORM_URL, WORKSHOPS, eventMinutes, formatMinutes, minutesOf } from '../lib/event'

// The slide that stays on screen during one part of the event: build time or presentations.
// It shows the name of that part. On the day of the event it also shows the time and what comes
// next, with the minutes left until then.
defineProps<{
  /** The name of the part of the event, for example "Build time". */
  title: string
  /** Shows the QR code of the event platform in the bottom right corner. */
  platformQr?: boolean
}>()

const { isLive } = useSlideSteps(0)
const now = useNow(isLive)

const base = import.meta.env.BASE_URL.replace(/\/$/, '')

// What comes next, in the order of the event: any optional workshops and every milestone
// outside matchmaking and build time (Pizza, Demos, Networking).
const MOMENTS = [
  ...WORKSHOPS.map(workshop => ({ start: workshop.start, title: workshop.title, room: workshop.room })),
  ...AGENDA
    .filter(block => block.kind !== 'build' && block.kind !== 'setup')
    .map(block => ({ start: block.start, title: block.title, room: '' })),
].sort((first, second) => minutesOf(first.start) - minutesOf(second.start))

// Minutes since midnight on the day of the event, and null on any other day.
const minutesNow = computed(() => eventMinutes(now.value))

const clock = computed(() => {
  if (minutesNow.value === null) return ''
  return `${String(Math.floor(minutesNow.value / 60)).padStart(2, '0')}:${String(minutesNow.value % 60).padStart(2, '0')}`
})

// The next moment of the event. On any other day it is the first one, without a countdown.
const next = computed(() => {
  const moment = MOMENTS.find(candidate => minutesOf(candidate.start) > (minutesNow.value ?? -1))
  if (!moment) return null

  const minutesLeft = minutesNow.value === null ? null : minutesOf(moment.start) - minutesNow.value
  return { ...moment, countdown: minutesLeft === null ? '' : `in ${formatMinutes(minutesLeft)}` }
})
</script>

<template>
  <div class="day-part">
    <AuroraBackdrop />
    <FloatingBits :count="14" />

    <div class="day-part-main">
      <img class="day-part-logo" :src="`${base}/codex-logo.gif`" alt="">
      <BigLine :text="title" size="giant" />
      <p v-if="clock" class="day-part-clock">{{ clock }}</p>
    </div>

    <div v-if="next" class="day-part-next">
      <span>Next · {{ next.start }}<template v-if="next.room"> · {{ next.room }}</template></span>
      <strong>{{ next.title }}</strong>
      <em v-if="next.countdown">{{ next.countdown }}</em>
    </div>

    <div v-if="platformQr" class="day-part-qr">
      <QrCode :url="PLATFORM_URL" />
      <span>{{ PLATFORM_LABEL }}</span>
    </div>
  </div>
</template>

<style scoped>
.day-part {
  position: absolute;
  inset: 0;
  color: #ffffff;
}

.day-part-main {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(96 * var(--pt));
  display: flex;
  flex-direction: column;
  align-items: center;
}

.day-part-logo {
  width: calc(104 * var(--pt));
  height: calc(104 * var(--pt));
  margin-bottom: calc(22 * var(--pt));
  filter: drop-shadow(0 calc(8 * var(--pt)) calc(20 * var(--pt)) rgba(20, 14, 80, 0.45));
  animation: deck-pop 800ms var(--deck-ease-spring) both;
}

.day-part-clock {
  margin: calc(14 * var(--pt)) 0 0 0;
  font-size: calc(34 * var(--pt));
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: rgba(255, 255, 255, 0.9);
  animation: deck-rise 800ms var(--deck-ease-out) 600ms both;
}

.day-part-next {
  position: absolute;
  left: calc(34 * var(--pt));
  bottom: calc(30 * var(--pt));
  max-width: calc(560 * var(--pt));
  padding: calc(14 * var(--pt)) calc(18 * var(--pt));
  border-radius: calc(16 * var(--pt));
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: rgba(255, 255, 255, 0.16);
  backdrop-filter: blur(calc(14 * var(--pt)));
  animation: deck-rise 800ms var(--deck-ease-out) 800ms both;
}

.day-part-next span {
  display: block;
  font-size: calc(12 * var(--pt));
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.8);
}

.day-part-next strong {
  display: block;
  margin-top: calc(4 * var(--pt));
  font-size: calc(21 * var(--pt));
  font-weight: 600;
  line-height: 1.2;
}

.day-part-next em {
  display: block;
  margin-top: calc(4 * var(--pt));
  font-size: calc(16 * var(--pt));
  font-style: normal;
  color: rgba(255, 255, 255, 0.85);
}

.day-part-qr {
  position: absolute;
  right: calc(34 * var(--pt));
  bottom: calc(30 * var(--pt));
  width: calc(124 * var(--pt));
  padding: calc(10 * var(--pt)) calc(10 * var(--pt)) calc(8 * var(--pt));
  border-radius: calc(14 * var(--pt));
  background: #ffffff;
  color: var(--codex-fg);
  text-align: center;
  box-shadow: 0 calc(10 * var(--pt)) calc(30 * var(--pt)) rgba(20, 14, 80, 0.3);
  animation: deck-rise 800ms var(--deck-ease-out) 1000ms both;
}

.day-part-qr span {
  display: block;
  margin-top: calc(6 * var(--pt));
  font-size: calc(10.5 * var(--pt));
  font-weight: 600;
}
</style>
