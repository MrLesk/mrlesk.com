<script setup lang="ts">
import { computed, ref } from 'vue'
import { releaseFocus } from '../lib/focus'
import { CHANGE_CHOICES } from '../lib/workshop'

// Slide "One change": the three changes the room votes on, as cards A, B and C.
//
// The slide has no Slidev clicks. The presenter clicks the card that won the vote. That marks
// the card, copies its message for ChatGPT and shows the message under the cards, so the room
// reads what is sent. The choices live in `CHANGE_CHOICES` in lib/workshop.ts.
const LETTERS = ['A', 'B', 'C']

/** The place of the winning card in CHANGE_CHOICES, or null before the presenter picks one. */
const pickedIndex = ref<number | null>(null)
/** False when the browser refused to copy. The message is then selected by hand on the slide. */
const isCopied = ref(false)

const pickedChoice = computed(() => (pickedIndex.value === null ? null : CHANGE_CHOICES[pickedIndex.value]))

async function pick(index: number, event: MouseEvent): Promise<void> {
  pickedIndex.value = index
  releaseFocus(event)
  try {
    await navigator.clipboard.writeText(CHANGE_CHOICES[index]!.request)
    isCopied.value = true
  } catch {
    isCopied.value = false
  }
}
</script>

<template>
  <div class="vote">
    <div class="vote-cards">
      <button
        v-for="(choice, index) in CHANGE_CHOICES"
        :key="choice.name"
        type="button"
        class="vote-card"
        :class="{ 'is-picked': index === pickedIndex, 'is-passed': pickedIndex !== null && index !== pickedIndex }"
        :style="{ '--order': index }"
        @click="pick(index, $event)"
      >
        <span class="vote-letter">{{ LETTERS[index] }}</span>
        <span class="vote-name">{{ choice.name }}</span>
        <span class="vote-what">{{ choice.what }}</span>
      </button>
    </div>

    <p v-if="pickedChoice" class="vote-message">
      <span class="vote-message-text">{{ pickedChoice.request }}</span>
      <span class="vote-message-state">{{ isCopied ? 'Copied' : 'Select the text to copy it' }}</span>
    </p>
  </div>
</template>

<style scoped>
.vote {
  margin-bottom: calc(24 * var(--pt));
}

.vote-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: calc(14 * var(--pt));
  margin-top: calc(16 * var(--pt));
}

/* Each card comes in a little after the one before it. */
.vote-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: calc(24 * var(--pt)) calc(24 * var(--pt)) calc(28 * var(--pt));
  border: 1.5px solid var(--sites-line);
  border-radius: calc(18 * var(--pt));
  background: #ffffff;
  box-shadow: var(--sites-shadow);
  text-align: left;
  cursor: pointer;
  transition:
    border-color 300ms ease,
    box-shadow 300ms ease,
    opacity 300ms ease;
  animation: sites-rise 800ms var(--sites-ease-out) both;
  animation-delay: calc(250ms + var(--order) * 200ms);
}

.vote-letter {
  display: grid;
  place-items: center;
  width: calc(46 * var(--pt));
  height: calc(46 * var(--pt));
  border-radius: 50%;
  background: var(--codex-accent-soft);
  color: var(--codex-accent);
  font-size: calc(22 * var(--pt));
  font-weight: 700;
  transition:
    background 300ms ease,
    color 300ms ease;
}

.vote-name {
  margin-top: calc(18 * var(--pt));
  font-size: calc(29 * var(--pt));
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.15;
}

.vote-what {
  margin-top: calc(6 * var(--pt));
  color: var(--codex-fg-muted);
  font-size: calc(17 * var(--pt));
}

/* The winner stands out and the two others step back. */
.vote-card.is-picked {
  border-color: var(--codex-accent);
  box-shadow: 0 calc(12 * var(--pt)) calc(30 * var(--pt)) rgba(52, 66, 224, 0.25);
}

.vote-card.is-picked .vote-letter {
  background: var(--codex-accent);
  color: #ffffff;
}

.vote-card.is-passed {
  opacity: 0.45;
}

/* The winner's message for ChatGPT, as the presenter pastes it. */
.vote-message {
  display: flex;
  align-items: flex-start;
  gap: calc(14 * var(--pt));
  margin: calc(16 * var(--pt)) 0 0 0;
  padding: calc(14 * var(--pt)) calc(18 * var(--pt));
  border-radius: calc(12 * var(--pt));
  background: var(--sites-panel);
  font-size: calc(16 * var(--pt));
  line-height: 1.4;
  animation: sites-rise 500ms var(--sites-ease-out) both;
}

.vote-message-text {
  flex: 1;
  user-select: text;
}

.vote-message-state {
  flex: none;
  padding: calc(2 * var(--pt)) calc(10 * var(--pt));
  border-radius: 999px;
  background: var(--sites-live-soft);
  color: var(--sites-live);
  font-size: calc(12 * var(--pt));
  font-weight: 600;
}
</style>
