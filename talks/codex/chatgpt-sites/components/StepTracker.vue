<script setup lang="ts">
import { BUILD_STEPS } from '../lib/workshop'

// The "you are here" marker of the live build, in the top right corner of the four step slides:
// the four steps, with the current one filled and the ones already done ticked off.
defineProps<{
  /** The step this slide belongs to: 1 Prompt, 2 Preview, 3 Change, 4 Share. */
  current: 1 | 2 | 3 | 4
}>()
</script>

<template>
  <div class="tracker">
    <span
      v-for="(step, index) in BUILD_STEPS"
      :key="step.name"
      class="tracker-step"
      :class="{ 'is-current': index + 1 === current, 'is-done': index + 1 < current }"
    >
      <i class="tracker-number">
        <SiteIcon v-if="index + 1 < current" name="check" />
        <template v-else>{{ index + 1 }}</template>
      </i>
      {{ step.name }}
    </span>
  </div>
</template>

<style scoped>
/* The slide's title is on the left of the same line. */
.tracker {
  position: absolute;
  top: calc(58 * var(--pt));
  right: calc(55 * var(--pt));
  display: flex;
  align-items: center;
  gap: calc(8 * var(--pt));
  animation: sites-rise 700ms var(--sites-ease-out) 150ms both;
}

.tracker-step {
  display: flex;
  align-items: center;
  gap: calc(6 * var(--pt));
  padding: calc(4 * var(--pt)) calc(11 * var(--pt)) calc(4 * var(--pt)) calc(5 * var(--pt));
  border: 1px solid var(--sites-line);
  border-radius: 999px;
  color: var(--codex-fg-muted);
  font-size: calc(13 * var(--pt));
  font-weight: 600;
}

.tracker-number {
  display: grid;
  place-items: center;
  width: calc(19 * var(--pt));
  height: calc(19 * var(--pt));
  border-radius: 50%;
  background: rgba(3, 10, 24, 0.07);
  font-size: calc(11 * var(--pt));
  font-style: normal;
}

.tracker-step.is-done {
  border-color: transparent;
  background: var(--codex-accent-soft);
  color: var(--codex-accent);
}

.tracker-step.is-done .tracker-number {
  background: transparent;
  font-size: calc(12 * var(--pt));
}

.tracker-step.is-current {
  border-color: transparent;
  background: var(--codex-accent);
  box-shadow: 0 calc(5 * var(--pt)) calc(14 * var(--pt)) rgba(52, 66, 224, 0.3);
  color: #ffffff;
}

.tracker-step.is-current .tracker-number {
  background: rgba(255, 255, 255, 0.24);
}
</style>
