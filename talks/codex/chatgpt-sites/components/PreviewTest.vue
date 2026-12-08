<script setup lang="ts">
// Slide "The preview": the two checks that show the new Site works. The starting numbers of the
// prompt make them easy: a €72 bill, first for three people, then for four.
// It has no clicks: the two cards come in one after the other.
const CHECKS = [
  { people: 3, share: '€24' },
  { people: 4, share: '€18' },
]
</script>

<template>
  <div class="checks">
    <template v-for="(check, index) in CHECKS" :key="check.people">
      <SiteIcon v-if="index > 0" name="chevron" class="checks-arrow" />
      <div class="check" :style="{ '--order': index }">
        <span class="check-input">€72 bill · {{ check.people }} people</span>
        <span class="check-share">{{ check.share }}<small>each</small></span>
        <SiteIcon name="check" class="check-tick" />
      </div>
    </template>
  </div>
</template>

<style scoped>
.checks {
  display: flex;
  align-items: center;
  gap: calc(16 * var(--pt));
  margin: calc(18 * var(--pt)) 0 calc(26 * var(--pt));
}

/* The second card comes in a little after the first. */
.check {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: calc(28 * var(--pt)) calc(30 * var(--pt)) calc(30 * var(--pt));
  border: 1px solid var(--sites-line);
  border-radius: calc(18 * var(--pt));
  background: #ffffff;
  box-shadow: var(--sites-shadow);
  animation: sites-rise 800ms var(--sites-ease-out) both;
  animation-delay: calc(250ms + var(--order) * 500ms);
}

.check-input {
  color: var(--codex-fg-muted);
  font-size: calc(20 * var(--pt));
  font-weight: 500;
}

.check-share {
  display: flex;
  align-items: baseline;
  gap: calc(10 * var(--pt));
  margin-top: calc(10 * var(--pt));
  font-size: calc(92 * var(--pt));
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1.05;
}

.check-share small {
  color: var(--codex-fg-muted);
  font-size: calc(26 * var(--pt));
  font-weight: 500;
  letter-spacing: -0.01em;
}

/* The green tick in the card's corner pops in after its card. */
.check-tick {
  position: absolute;
  top: calc(24 * var(--pt));
  right: calc(24 * var(--pt));
  box-sizing: border-box;
  width: calc(38 * var(--pt));
  height: calc(38 * var(--pt));
  padding: calc(9 * var(--pt));
  border-radius: 50%;
  background: var(--sites-live);
  color: #ffffff;
  stroke-width: 3;
  animation: sites-pop 500ms var(--sites-ease-spring) both;
  animation-delay: calc(900ms + var(--order) * 500ms);
}

.checks-arrow {
  flex: none;
  color: var(--codex-accent);
  font-size: calc(24 * var(--pt));
  animation: sites-pop 500ms var(--sites-ease-spring) 700ms both;
}
</style>
