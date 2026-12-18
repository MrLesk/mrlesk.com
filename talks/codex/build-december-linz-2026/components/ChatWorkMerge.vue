<script setup lang="ts">
import { useId } from 'vue'
import blossom from '../openai/blossom-black.svg'

defineProps<{ live: boolean, thumbnail?: boolean }>()
const joinId = useId()
const prompt = 'Build our Linz meetup site'
</script>

<template>
  <div class="merge" :class="{ playing: live }">
    <template v-if="live">
      <!-- Blend only the two white discs. Keep the labels and brand mark sharp. -->
      <svg width="0" height="0">
        <filter :id="joinId" primitiveUnits="objectBoundingBox" color-interpolation-filters="sRGB">
          <feGaussianBlur stdDeviation="0.03" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" />
          <feDropShadow dx="0" dy="0.018" stdDeviation="0.028" flood-color="#382562" flood-opacity="0.14" />
        </filter>
      </svg>
      <div class="discs" :style="{ filter: `url(#${joinId})` }">
        <i class="half" />
        <i class="half" />
      </div>
      <div class="labels">
        <div class="half">
          <svg viewBox="0 0 32 32">
            <path d="M7.1 24a12 12 0 1 1 5.2 3.4L5 29z" />
            <path d="M11 14h10m-10 5h6" />
          </svg>
          Chat
        </div>
        <div class="half">
          <svg viewBox="0 0 32 32">
            <rect x="3" y="9" width="26" height="18" rx="4" />
            <path d="M11 9V7a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v2M3 15q13 6 26 0M16 17v3" />
          </svg>
          Work
        </div>
      </div>
    </template>
    <div v-if="!thumbnail" class="composer">
      <div class="prompt">
        <svg viewBox="0 0 24 24"><path d="M12 4v16M4 12h16" /></svg>
        <div>
          <span v-for="(letter, i) in prompt" :key="i" :style="{ '--i': i }">{{ letter }}</span>
        </div>
        <svg class="send" viewBox="0 0 24 24"><path d="M12 19V5m-6 6 6-6 6 6" /></svg>
      </div>
    </div>
    <img :src="blossom" class="mark" :class="{ small: thumbnail }" alt="">
  </div>
</template>

<style scoped>
.merge, .discs, .labels, .half, .composer, .mark {
  position: absolute;
  inset: 0;
  margin: auto;
  display: grid;
  place-items: center;
}

.merge {
  --motion: 5.4s cubic-bezier(0.65, 0, 0.25, 1) both;
  color: #141414;
}

.merge::before {
  content: '';
  position: absolute;
  inset: -22%;
  background:
    radial-gradient(ellipse at 70% 73%, #ffb776, transparent 31%),
    radial-gradient(ellipse at 81% 41%, #ffaca8, transparent 35%),
    radial-gradient(ellipse at 25% 41%, #62b9ff, transparent 37%),
    linear-gradient(145deg, #9798ff 12%, #eef9ff 49%, #fff3d4 80%);
}

.playing::before { animation: drift var(--motion); }

@keyframes drift {
  0% { transform: rotate(14deg); }
  52% { transform: rotate(-20deg) scale(0.94); }
  100% { transform: none; }
}

.merge svg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2;
}

.half {
  --side: -1;
  width: 35%;
  height: 35%;
  border-radius: 50%;
  animation: join var(--motion);
}

.half + .half { --side: 1; }
.discs .half { background: white; }

.labels .half {
  align-content: center;
  gap: 1.7cqw;
  font-size: 5.6cqw;
  letter-spacing: -0.035em;
}

.labels svg { width: 10cqw; }

@keyframes join {
  0% { transform: translate(calc(var(--side) * 62%), calc(var(--side) * 32%)); }
  23% { transform: translate(calc(var(--side) * 67%), calc(var(--side) * 5%)); }
  36% { transform: translate(calc(var(--side) * 46%), calc(var(--side) * -10%)); }
  48% { transform: translate(0) scale(1.37); }
  54%, 100% { transform: translate(0) scale(1.3); }
}

.labels { animation: dissolve var(--motion); }
.discs { animation: handoff var(--motion); }

@keyframes dissolve {
  0%, 33% { opacity: 1; }
  40%, 100% { opacity: 0; }
}

@keyframes handoff {
  0%, 53% { opacity: 1; }
  56%, 100% { opacity: 0; visibility: hidden; }
}

.mark { width: 44%; transform: translateY(-30%); }
.mark.small { width: 86%; transform: none; }

.composer {
  width: 85%;
  height: 16%;
  border-radius: 50cqw;
  background: white;
  transform: translateY(95%);
  box-shadow: 0 2cqw 6cqw #713c691c, 0 0.35cqw 0.8cqw #732b4810;
}

.prompt {
  width: 85cqw;
  display: flex;
  padding: 0 2.4cqw 0 4cqw;
  align-items: center;
  gap: 3cqw;
  font-size: 4.2cqw;
  font-weight: 400;
  letter-spacing: -0.025em;
}

.prompt svg { width: 5.5cqw; }
.prompt div { margin-right: auto; white-space: pre; }
.prompt .send {
  width: 10.8cqw;
  color: white;
  background: #101010;
  border-radius: 50%;
  padding: 2.4cqw;
}

.playing .mark { animation: reveal var(--motion); }
.playing .composer { animation: stretch var(--motion); }
.playing .prompt { animation: controls var(--motion); }
.playing .prompt span { animation: deck-fade 1ms calc(4150ms + var(--i) * 41ms) both; }

@keyframes reveal {
  0%, 40% { opacity: 0; transform: scale(0.75); animation-timing-function: ease-out; }
  50%, 61% { opacity: 1; transform: none; }
  76%, 100% { opacity: 1; transform: translateY(-30%); }
}

@keyframes stretch {
  0%, 51% { opacity: 0; }
  54%, 61% { opacity: 1; width: 45.5%; height: 45.5%; transform: none; }
  76%, 100% { opacity: 1; width: 85%; height: 16%; transform: translateY(95%); }
}

@keyframes controls {
  0%, 72% { opacity: 0; }
  77%, 100% { opacity: 1; }
}
</style>
