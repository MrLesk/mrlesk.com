<script setup lang="ts">
import { ref } from 'vue'
import { releaseFocus } from '../lib/focus'

// Slide "What we build": a frame that loads a web page inside the slide, with two buttons.
// "Reset demo" loads the page again, so its controls go back to their starting values.
// "Expand" lets the frame fill the whole slide.

defineProps<{
  /** Address of the page to show. */
  url: string
  /** What the page is, for screen readers. */
  title: string
}>()

/** Changing this number makes Vue create the iframe again, which loads the page again. */
const instance = ref(0)
const isExpanded = ref(false)

function reload(event: MouseEvent) {
  instance.value++
  releaseFocus(event)
}

function toggleExpanded(event: MouseEvent) {
  isExpanded.value = !isExpanded.value
  releaseFocus(event)
}
</script>

<template>
  <div class="live-site" :class="{ 'is-expanded': isExpanded }">
    <div class="live-site-tools">
      <button type="button" @click="reload"><SiteIcon name="reload" />Reset demo</button>
      <button type="button" :aria-expanded="isExpanded" @click="toggleExpanded">
        <SiteIcon name="expand" />{{ isExpanded ? 'Collapse' : 'Expand' }}
      </button>
    </div>
    <iframe :key="instance" :src="url" :title="title" />
  </div>
</template>

<style scoped>
.live-site {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  height: calc(390 * var(--pt));
  border: 1px solid var(--sites-line);
  border-radius: calc(14 * var(--pt));
  background: #fcf7ef;
  box-shadow: var(--sites-shadow);
}

.live-site.is-expanded {
  position: absolute;
  inset: 0;
  z-index: 20;
  height: auto;
  border: 0;
  border-radius: 0;
}

.live-site-tools {
  display: flex;
  flex: none;
  justify-content: flex-end;
  gap: calc(8 * var(--pt));
  padding: calc(4 * var(--pt)) calc(9 * var(--pt));
  border-bottom: 1px solid var(--sites-line);
  background: var(--sites-panel);
}

.live-site-tools button {
  display: inline-flex;
  align-items: center;
  gap: calc(6 * var(--pt));
  padding: calc(4 * var(--pt)) calc(9 * var(--pt));
  border-radius: calc(6 * var(--pt));
  color: var(--codex-accent);
  font-size: calc(13 * var(--pt));
  font-weight: 650;
}

.live-site-tools button:hover,
.live-site-tools button:focus-visible {
  background: var(--codex-accent-soft);
}

iframe {
  display: block;
  flex: 1;
  width: 100%;
  min-height: 0;
  border: 0;
}
</style>
