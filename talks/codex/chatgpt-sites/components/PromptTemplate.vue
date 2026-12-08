<script setup lang="ts">
import { ref } from 'vue'
import { releaseFocus } from '../lib/focus'
import { PROMPT_URL, WORKSHOP_PROMPT } from '../lib/workshop'

// Slide "The prompt": the prompt that builds the café bill splitter, with a button that copies
// it. The QR code opens this same slide on another screen, for the people who build along.
// The slide has no Slidev clicks.
const isCopied = ref(false)
/** True when the browser refused to copy. The prompt is then selected by hand on the slide. */
const hasCopyFailed = ref(false)

async function copyPrompt(event: MouseEvent): Promise<void> {
  releaseFocus(event)
  try {
    await navigator.clipboard.writeText(WORKSHOP_PROMPT)
    isCopied.value = true
    hasCopyFailed.value = false
  } catch {
    hasCopyFailed.value = true
  }
}
</script>

<template>
  <p class="lede">One message in ChatGPT Work.</p>

  <div class="prompt-grid">
    <div class="prompt-panel">
      <p class="prompt-text">{{ WORKSHOP_PROMPT }}</p>
      <button class="prompt-copy" type="button" @click="copyPrompt">
        {{ isCopied ? 'Copied' : 'Copy prompt' }}
      </button>
      <p v-if="hasCopyFailed" class="copy-hint" role="status">Select the prompt text to copy it.</p>
    </div>
    <a class="prompt-qr" :href="PROMPT_URL">
      <QrCode :url="PROMPT_URL" />
      <span>Building along? Get the prompt</span>
    </a>
  </div>

  <p class="kicker">It says where to start, what visitors can change, and what they see.</p>
</template>

<style scoped>
.prompt-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) calc(150 * var(--pt));
  align-items: start;
  gap: calc(16 * var(--pt));
  margin-bottom: calc(24 * var(--pt));
  animation: sites-rise 800ms var(--sites-ease-out) 200ms both;
}

.prompt-panel {
  padding: calc(19 * var(--pt)) calc(23 * var(--pt));
  border: 1px solid var(--sites-line);
  border-radius: calc(16 * var(--pt));
  background: var(--sites-panel);
}

.prompt-panel .prompt-text {
  margin-bottom: calc(14 * var(--pt));
  font-size: calc(22 * var(--pt));
  line-height: 1.4;
  user-select: text;
}

.prompt-copy {
  padding: calc(6 * var(--pt)) calc(14 * var(--pt));
  border-radius: calc(8 * var(--pt));
  background: var(--codex-accent);
  color: #fff;
  font-size: calc(16 * var(--pt));
  font-weight: 650;
}

.prompt-panel .copy-hint {
  margin: calc(8 * var(--pt)) 0 0;
  color: var(--codex-fg-muted);
}

.prompt-qr {
  display: grid;
  justify-items: center;
  gap: calc(9 * var(--pt));
  padding: calc(12 * var(--pt));
  border: 1px solid var(--sites-line);
  border-radius: calc(12 * var(--pt));
  background: #fff;
  font-size: calc(13 * var(--pt));
  font-weight: 650;
  line-height: 1.3;
  text-align: center;
}
</style>
