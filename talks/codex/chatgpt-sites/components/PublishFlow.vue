<script setup lang="ts">
import { LIVE_SITE_ADDRESS, LIVE_SITE_URL } from '../lib/workshop'

// Slide "Publish and share": the last step of the live build.
//
//   left    what the presenter does in ChatGPT: publish, share, choose who can open the Site.
//           The room saw the three choices on the Visibility slide.
//   right   the room's part: a QR code that opens the finished Site on a phone.
//
// The slide has no clicks. For as long as it is on screen, the three steps on the left light up
// one after another.
const CHOICES = [
  { icon: 'lock', label: 'Just you', isPicked: false },
  { icon: 'people', label: 'Specific people', isPicked: false },
  { icon: 'globe', label: 'Public', isPicked: true },
] as const
</script>

<template>
  <div class="publish">
    <div class="publish-flow">
      <div class="publish-steps">
        <span class="publish-step" style="--order: 0"><i>1</i>Publish</span>
        <SiteIcon name="chevron" class="publish-arrow" />
        <span class="publish-step" style="--order: 1"><i>2</i>Share</span>
      </div>

      <div class="publish-choices" style="--order: 2">
        <span class="publish-choices-title"><i>3</i>Who can open it</span>
        <span v-for="choice in CHOICES" :key="choice.label" class="publish-choice" :class="{ 'is-picked': choice.isPicked }">
          <SiteIcon :name="choice.icon" />{{ choice.label }}
          <SiteIcon v-if="choice.isPicked" name="check" class="publish-picked" />
        </span>
      </div>

      <p class="publish-warning">No private data on a public page.</p>
    </div>

    <QrCard class="publish-qr" :url="LIVE_SITE_URL" title="Now you: try it on your phone" :caption="LIVE_SITE_ADDRESS" />
  </div>
</template>

<style scoped>
.publish {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: start;
  gap: calc(40 * var(--pt));
  margin-top: calc(22 * var(--pt));
}

.publish-flow {
  animation: sites-rise 800ms var(--sites-ease-out) 200ms both;
}

.publish-steps {
  display: flex;
  align-items: center;
  gap: calc(16 * var(--pt));
  margin-bottom: calc(16 * var(--pt));
}

/* The three steps share one look and take turns in the light: a third of the loop each. */
.publish-step,
.publish-choices {
  border: 1px solid var(--sites-line);
  background: #ffffff;
  animation: publish-turn 4.5s ease-in-out infinite;
  animation-delay: calc(900ms + var(--order) * 1500ms);
}

.publish-step {
  display: flex;
  align-items: center;
  gap: calc(12 * var(--pt));
  padding: calc(12 * var(--pt)) calc(24 * var(--pt)) calc(12 * var(--pt)) calc(12 * var(--pt));
  border-radius: 999px;
  font-size: calc(24 * var(--pt));
  font-weight: 600;
  letter-spacing: -0.02em;
}

.publish-step i,
.publish-choices-title i {
  display: grid;
  place-items: center;
  width: calc(30 * var(--pt));
  height: calc(30 * var(--pt));
  border-radius: 50%;
  background: var(--codex-accent-soft);
  color: var(--codex-accent);
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: calc(13 * var(--pt));
  font-style: normal;
  font-weight: 600;
}

.publish-arrow {
  flex: none;
  color: var(--codex-fg-muted);
  font-size: calc(22 * var(--pt));
}

.publish-choices {
  display: flex;
  flex-direction: column;
  gap: calc(6 * var(--pt));
  padding: calc(14 * var(--pt));
  border-radius: calc(18 * var(--pt));
}

.publish-choices-title {
  display: flex;
  align-items: center;
  gap: calc(12 * var(--pt));
  margin-bottom: calc(4 * var(--pt));
  font-size: calc(20 * var(--pt));
  font-weight: 600;
}

.publish-choice {
  display: flex;
  align-items: center;
  gap: calc(10 * var(--pt));
  padding: calc(7 * var(--pt)) calc(12 * var(--pt));
  border-radius: calc(10 * var(--pt));
  color: var(--codex-fg-muted);
  font-size: calc(17 * var(--pt));
  font-weight: 500;
}

.publish-choice.is-picked {
  background: var(--sites-live-soft);
  color: var(--sites-live);
  font-weight: 600;
}

.publish-picked {
  margin-left: auto;
}

.publish-warning {
  margin: calc(14 * var(--pt)) 0 0 0;
  color: var(--codex-fg-muted);
  font-size: calc(15 * var(--pt));
}

/* The card is a little wider than on "Thank you", so the Site's long address fits on one line.
   ".publish" in front makes these rules win over the card's own width and shadow. */
.publish .publish-qr {
  width: calc(280 * var(--pt));
  box-shadow: var(--sites-shadow);
  animation: sites-pop 700ms var(--sites-ease-spring) 500ms both;
}

@keyframes publish-turn {
  0%,
  33%,
  100% {
    border-color: var(--sites-line);
    box-shadow: 0 0 0 0 rgba(52, 66, 224, 0);
  }
  6%,
  27% {
    border-color: var(--codex-accent);
    box-shadow: 0 calc(10 * var(--pt)) calc(26 * var(--pt)) rgba(52, 66, 224, 0.2);
  }
}
</style>
