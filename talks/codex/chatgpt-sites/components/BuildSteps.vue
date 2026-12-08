<script setup lang="ts">
import { BUILD_STEPS } from '../lib/workshop'

// The four steps of the live build as a row of cards. "Build it with me" shows them before the
// build, with their numbers. "Your turn" shows them after it, ticked off (`done`).
// It has no clicks: the cards come in one after another by themselves.
defineProps<{
  /** Shows a green tick on every card instead of its number. */
  done?: boolean
}>()
</script>

<template>
  <div class="steps" :class="{ 'is-done': done }">
    <template v-for="(step, index) in BUILD_STEPS" :key="step.name">
      <SiteIcon v-if="index > 0" name="chevron" class="steps-arrow" :style="{ '--order': index }" />
      <div class="steps-card" :style="{ '--order': index }">
        <span class="steps-number">
          <SiteIcon v-if="done" name="check" />
          <template v-else>{{ index + 1 }}</template>
        </span>
        <span class="steps-name">{{ step.name }}</span>
        <span class="steps-what">{{ step.what }}</span>
      </div>
    </template>
  </div>
</template>

<style scoped>
.steps {
  display: flex;
  align-items: stretch;
  gap: calc(10 * var(--pt));
  margin: calc(18 * var(--pt)) 0 calc(26 * var(--pt));
}

/* Each card comes in a little after the one before it. */
.steps-card {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
  padding: calc(26 * var(--pt)) calc(20 * var(--pt)) calc(30 * var(--pt));
  border: 1px solid var(--sites-line);
  border-radius: calc(18 * var(--pt));
  background: #ffffff;
  box-shadow: var(--sites-shadow);
  animation: sites-rise 800ms var(--sites-ease-out) both;
  animation-delay: calc(250ms + var(--order) * 280ms);
}

.steps-number {
  display: grid;
  place-items: center;
  width: calc(38 * var(--pt));
  height: calc(38 * var(--pt));
  border-radius: 50%;
  background: linear-gradient(135deg, var(--codex-grad-1), var(--codex-grad-2));
  color: #ffffff;
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: calc(16 * var(--pt));
  font-weight: 600;
}

/* A step that is done has a green tick in place of its number. */
.is-done .steps-number {
  background: var(--sites-live);
  font-size: calc(19 * var(--pt));
  stroke-width: 3;
}

.steps-name {
  margin-top: calc(18 * var(--pt));
  font-size: calc(33 * var(--pt));
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.1;
}

.steps-what {
  margin-top: calc(8 * var(--pt));
  color: var(--codex-fg-muted);
  font-size: calc(17 * var(--pt));
  line-height: 1.3;
}

.steps-arrow {
  flex: none;
  align-self: center;
  color: var(--codex-accent);
  font-size: calc(20 * var(--pt));
  animation: sites-pop 500ms var(--sites-ease-spring) both;
  animation-delay: calc(350ms + var(--order) * 280ms);
}
</style>
