<script setup lang="ts">
import { useNav } from '@slidev/client'
import { computed } from 'vue'
import { useSlideSteps } from '../composables/useSlideSteps'
import { API_NEWS, NEWS } from '../lib/news'
import openai from '../openai/openai-black.svg'
import openaiWhite from '../openai/openai-white.svg'
import blossom from '../openai/blossom-white.svg'

const props = defineProps<{ section: 'products' | 'api' }>()
const api = props.section === 'api'
const items = api ? API_NEWS : NEWS
const heading = api ? 'OpenAI API updates' : 'News from OpenAI'

// The news opener waits for a click. Both sections end on a static recap.
const opener = api ? 0 : 1
const { step, isLive } = useSlideSteps(items.length + opener)
const { isPrintMode } = useNav()
const index = computed(() => step.value - opener)
const current = computed(() => items[index.value])
const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
</script>

<template>
  <div v-if="index < 0" class="opening">
    <img :src="blossom" alt="">
    <span>December 2026</span>
    <h1>OpenAI news</h1>
  </div>
  <div v-else-if="current" :key="current.scene" class="feature" :class="{ 'is-api': api }">
    <div class="copy">
      <img class="brand" :src="'logo' in current ? current.logo : openaiWhite" alt="">
      <div class="intro">
        <h1>{{ current.title }}</h1>
        <p>{{ current.body }}</p>
      </div>
      <div class="progress">
        <span>{{ api ? 'API updates' : 'Product news' }}</span>
        <div class="steps" aria-hidden="true">
          <i v-for="(_, n) in items" :key="n" :class="{ reached: n <= index }" />
        </div>
        <span>{{ index + 1 }} / {{ items.length }}</span>
      </div>
    </div>
    <MiniScene :name="current.scene" :live="isLive && !reduceMotion && !isPrintMode" />
  </div>
  <div v-else class="recap" :class="{ 'api-grid': api }">
    <div class="recap-heading">
      <h1>{{ heading }}</h1>
      <img :src="openai" alt="OpenAI">
    </div>
    <div class="topics">
      <article v-for="item in items" :key="item.scene">
        <MiniScene :name="item.scene" :live="false" thumbnail />
        <div>
          <h2>{{ item.title }}</h2>
          <p>{{ item.recap }}</p>
        </div>
      </article>
    </div>
    <DeckFooter />
  </div>
</template>

<style scoped>
.opening {
  position: relative;
  height: 100%;
  color: white;
  background:
    linear-gradient(to bottom, #00152766, transparent 26%, transparent 42%, #000915b8 76%, #000915ee),
    url('../openai/astra-63.webp') center / cover;
}

.opening img {
  position: absolute;
  top: 1.4rem;
  left: 1.75rem;
  width: 4rem;
}

.opening span {
  position: absolute;
  top: 2.45rem;
  right: 2.75rem;
  font-size: 1.3rem;
  font-weight: 500;
  letter-spacing: -0.02em;
}

.opening h1 {
  position: absolute;
  inset: auto 0 14%;
  margin: 0;
  text-align: center;
  font-size: 5.85rem;
  line-height: 1.15;
  font-weight: 500;
  letter-spacing: -0.055em;
  color: inherit;
  animation: deck-rise 750ms var(--deck-ease-out) both;
}

.feature {
  display: grid;
  grid-template-columns: minmax(0, 1fr) calc(540 * var(--pt));
  height: 100%;
  background: white;
  color: #101010;
}

.is-api {
  color: white;
  background: #101010;
}

.copy {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.7rem 2.65rem 2.1rem;
}

.brand {
  height: 3.2rem;
  width: auto;
  align-self: flex-start;
  margin-left: -0.75rem;
}

.intro {
  animation: deck-rise 460ms var(--deck-ease-out) both;
}

.intro h1 {
  margin: 0;
  color: inherit;
  font-size: 2.92rem;
  font-weight: 550;
  letter-spacing: -0.047em;
  line-height: 1.04;
  text-wrap: balance;
}

.intro p {
  margin: 1.15rem 0 0;
  font-size: 1.31rem;
  line-height: 1.35;
  letter-spacing: -0.012em;
  opacity: 0.79;
  text-wrap: pretty;
}

.progress, .steps, .recap-heading {
  display: flex;
  align-items: center;
}

.progress {
  gap: 1rem;
  font-size: 0.92rem;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}

.steps {
  flex: 1;
  gap: 0.25rem;
}

.steps i {
  flex: 1;
  height: 0.16rem;
  background: currentColor;
  opacity: 0.16;
}

.steps .reached {
  opacity: 1;
}

.recap {
  height: 100%;
  padding: 2.25rem 2.75rem 3.75rem;
  display: flex;
  flex-direction: column;
  background: white;
}

.recap-heading {
  justify-content: space-between;
}

.recap-heading h1 {
  margin: 0;
  font-size: 2.23rem;
  letter-spacing: -0.04em;
}

.recap-heading img {
  width: 7rem;
  margin-right: -0.8rem;
}

.topics {
  flex: 1;
  display: grid;
  align-content: center;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.05rem;
}

.topics article {
  animation: deck-rise 450ms var(--deck-ease-out) both;
}

.topics :deep(.scene) {
  border-radius: 0.85rem;
  margin-bottom: 1rem;
}

.topics h2 {
  margin: 0 0 0.35rem;
  font-size: 1.42rem;
  line-height: 1.12;
  letter-spacing: -0.035em;
}

.topics p {
  margin: 0;
  font-size: 1.06rem;
  line-height: 1.3;
  color: var(--codex-fg-muted);
  text-wrap: pretty;
}

.api-grid .topics {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(3, auto);
  gap: 1.15rem 2.4rem;
  padding-top: 1.2rem;
}

.api-grid article {
  display: grid;
  align-items: center;
  grid-template-columns: 6.6rem 1fr;
  gap: 1rem;
}

.api-grid .topics :deep(.scene) {
  margin-bottom: 0;
}

@media (prefers-reduced-motion: reduce) {
  .opening h1, .intro, .topics article {
    animation: none;
  }
}
</style>
