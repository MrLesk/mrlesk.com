<script setup lang="ts">
import { computed, ref, useTemplateRef, watchEffect } from 'vue'
import { hits, bounces, positions } from '../openai/tennis-rally.json'
import footage from '../openai/tennis-rally.mp4'
import poster from '../openai/tennis-rally.webp'
import still from '../openai/tennis-return.webp'

const props = defineProps<{ live: boolean }>()
const player = useTemplateRef<HTMLVideoElement>('player')
const time = ref(0)
const sounds = [
  { label: 'racket hits', times: hits },
  { label: 'bounces', times: bounces },
]

// OpenAI's replay supplies one ball position per frame at 24 fps. The still is frame 100.
const frame = computed(() => props.live ? Math.min(Math.round(time.value * 24), positions.length - 1) : 100)
const ball = computed(() => positions[frame.value])
const trail = computed(() => positions.slice(Math.max(0, frame.value - 26), frame.value + 1).join(' '))

watchEffect((cleanup) => {
  const video = player.value
  if (!video) return
  time.value = 0
  const follow: VideoFrameRequestCallback = (_, { mediaTime }) => {
    time.value = mediaTime
    handle = video.requestVideoFrameCallback(follow)
  }
  let handle = video.requestVideoFrameCallback(follow)
  cleanup(() => video.cancelVideoFrameCallback(handle))
})
</script>

<template>
  <div class="replay">
    <div class="question">How many hits and bounces?</div>
    <div class="court">
      <video v-if="live" ref="player" :src="footage" :poster="poster" playsinline autoplay muted loop />
      <img v-else :src="still" alt="">
      <svg viewBox="0 0 1920 1080">
        <polyline :points="trail" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" />
        <circle :cx="ball[0]" :cy="ball[1]" r="13" fill="currentColor" stroke="#142f46" stroke-width="3" />
      </svg>
    </div>
    <div class="results">
      <div v-for="sound in sounds" :key="sound.label">
        <div class="total"><strong>{{ sound.times.length }}</strong> {{ sound.label }}</div>
        <div class="ticks">
          <i v-for="at in sound.times" :key="at" :class="{ heard: !live || time >= at }" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.replay {
  --ball: #e2ff54;
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-rows: 1fr auto 1fr;
  align-items: center;
  background: #102e4c;
  color: white;
}

.question {
  text-align: center;
  font-size: 5.65cqw;
  letter-spacing: -0.035em;
}

.court {
  position: relative;
  aspect-ratio: 16 / 9;
}

.court > * {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.court svg {
  color: var(--ball);
  filter: drop-shadow(0 1px 2px #0e234bb3);
}

.results {
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: 0 7cqw;
  gap: 9cqw;
}

.total {
  display: flex;
  gap: 2cqw;
  align-items: baseline;
  font-size: 4cqw;
  letter-spacing: -0.03em;
}

.total strong {
  font-size: 7.6cqw;
  font-weight: 550;
  color: var(--ball);
}

.ticks {
  display: flex;
  gap: 0.6cqw;
  margin-top: 1.65cqw;
}

.ticks i {
  flex: 1;
  height: 0.9cqw;
  background: #ffffff47;
}

.ticks .heard { background: var(--ball); }
</style>
