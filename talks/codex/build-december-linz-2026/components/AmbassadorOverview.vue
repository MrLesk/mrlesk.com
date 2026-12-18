<script setup lang="ts">
import { useSlideSteps } from '../composables/useSlideSteps'
import { AMBASSADOR_NUMBERS } from '../lib/event'

// "OpenAI Codex Ambassadors": four animated bento cards that spring in one per click.
// The page's `clicks:` must be 4.
// Click 1: Program launched in February 2026 (plain, accessible summary).
// Click 2: Global community (220+ ambassadors & growing fast, 63+ countries).
// Click 3: Austria momentum from Vienna in 2026 (7 events, 1,500+ sign-ups).
// Click 4: Today in Linz (first Codex event in Linz, 172 sign-ups).
const { step, isLive } = useSlideSteps(4)

function shouldCount(cardStep: number): boolean {
  return !isLive.value || step.value >= cardStep
}
</script>

<template>
  <div class="ambassador-grid">
    <article
      class="amb-card"
      :class="{ 'is-shown': step >= 1, 'is-latest': step === 1 }"
    >
      <span class="amb-kicker">Started February 2026</span>
      <div class="amb-headline">Local Codex communities</div>
      <p class="amb-copy">
        Community leaders hosting local events, sharing real projects, and bringing feedback straight to OpenAI.
      </p>
      <div class="amb-tags">
        <span>Events</span>
        <span>Content</span>
        <span>Open to all</span>
      </div>
    </article>

    <article
      class="amb-card"
      :class="{ 'is-shown': step >= 2, 'is-latest': step === 2 }"
    >
      <div class="amb-top-row">
        <span class="amb-kicker">Global community</span>
        <span class="amb-live-badge"><i /> Growing fast</span>
      </div>
      <div class="amb-metrics">
        <div class="amb-metric">
          <strong class="amb-number">
            <CountUp :to="AMBASSADOR_NUMBERS.globalAmbassadors" :run="shouldCount(2)" />+
          </strong>
          <span class="amb-label">ambassadors worldwide</span>
        </div>
        <div class="amb-metric">
          <strong class="amb-number">
            <CountUp :to="AMBASSADOR_NUMBERS.globalCountries" :run="shouldCount(2)" />+
          </strong>
          <span class="amb-label">countries</span>
        </div>
      </div>
      <p class="amb-copy">
        Meetups, workshops and build days across the globe, supported by {{ AMBASSADOR_NUMBERS.regionalLeads }} Regional Leads.
      </p>
    </article>

    <article
      class="amb-card"
      :class="{ 'is-shown': step >= 3, 'is-latest': step === 3 }"
    >
      <span class="amb-kicker">Vienna in 2026</span>
      <div class="amb-metrics">
        <div class="amb-metric">
          <strong class="amb-number">
            <CountUp :to="AMBASSADOR_NUMBERS.viennaEvents" :run="shouldCount(3)" />
          </strong>
          <span class="amb-label">events</span>
        </div>
        <div class="amb-metric">
          <strong class="amb-number">
            <CountUp :to="AMBASSADOR_NUMBERS.viennaSignUps" :run="shouldCount(3)" />+
          </strong>
          <span class="amb-label">sign-ups</span>
        </div>
      </div>
      <p class="amb-copy">
        Lightning talks, a hackathon, meetups, coffee mornings and full build days across Vienna.
      </p>
    </article>

    <article
      class="amb-card is-highlight"
      :class="{ 'is-shown': step >= 4, 'is-latest': step === 4 }"
    >
      <span class="amb-orb" aria-hidden="true" />
      <span class="amb-kicker">Today · Linz</span>
      <div class="amb-metrics">
        <div class="amb-metric">
          <strong class="amb-number">1st</strong>
          <span class="amb-label">Codex event in Linz</span>
        </div>
        <div class="amb-metric">
          <strong class="amb-number">
            <CountUp :to="AMBASSADOR_NUMBERS.linzSignUps" :run="shouldCount(4)" />
          </strong>
          <span class="amb-label">sign-ups</span>
        </div>
      </div>
      <p class="amb-copy">
        Bringing the community to Upper Austria together with Young AI Leaders Linz at JKU.
      </p>
    </article>
  </div>
</template>

<style scoped>
.ambassador-grid {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: calc(14 * var(--pt));
  padding-bottom: calc(26 * var(--pt));
}

.amb-card {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: calc(8 * var(--pt));
  padding: calc(18 * var(--pt)) calc(22 * var(--pt));
  border-radius: calc(20 * var(--pt));
  border: 1px solid var(--deck-line);
  background: linear-gradient(180deg, #ffffff 0%, var(--deck-panel) 100%);
  opacity: 0;
  transform: translateY(calc(24 * var(--pt))) scale(0.95);
  transition:
    opacity 420ms ease,
    transform 720ms var(--deck-ease-spring),
    border-color 500ms ease,
    box-shadow 500ms ease;
}

.amb-card.is-shown {
  opacity: 1;
  transform: none;
}

.amb-card.is-latest {
  border-color: rgba(52, 66, 224, 0.45);
  box-shadow: var(--deck-shadow);
}

.amb-card.is-highlight {
  background: linear-gradient(135deg, var(--codex-grad-2), var(--codex-grad-3));
  border-color: transparent;
  color: #ffffff;
}

.amb-card.is-highlight.is-latest {
  box-shadow: 0 calc(16 * var(--pt)) calc(44 * var(--pt)) rgba(52, 66, 224, 0.34);
}

.amb-orb {
  position: absolute;
  right: -18%;
  top: -36%;
  width: 62%;
  height: 110%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(130, 224, 255, 0.35), rgba(130, 224, 255, 0) 70%);
  pointer-events: none;
  animation: amb-orb-drift 9s ease-in-out infinite;
}

@keyframes amb-orb-drift {
  0%, 100% {
    translate: 0 0;
    scale: 1;
  }
  50% {
    translate: -10% 12%;
    scale: 1.12;
  }
}

.amb-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: calc(8 * var(--pt));
}

.amb-kicker {
  position: relative;
  font-size: calc(12.5 * var(--pt));
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--codex-accent);
}

.amb-card.is-highlight .amb-kicker {
  color: rgba(255, 255, 255, 0.85);
}

.amb-live-badge {
  display: inline-flex;
  align-items: center;
  gap: calc(6 * var(--pt));
  padding: calc(3.5 * var(--pt)) calc(10 * var(--pt));
  border-radius: 999px;
  background: rgba(20, 161, 102, 0.12);
  color: #0e7c4d;
  font-size: calc(12 * var(--pt));
  font-weight: 600;
}

.amb-live-badge i {
  width: calc(7 * var(--pt));
  height: calc(7 * var(--pt));
  border-radius: 50%;
  background: var(--deck-green);
  box-shadow: 0 0 0 0 rgba(20, 161, 102, 0.55);
  animation: amb-ping 2s ease-out infinite;
}

@keyframes amb-ping {
  0% {
    box-shadow: 0 0 0 0 rgba(20, 161, 102, 0.55);
  }
  70% {
    box-shadow: 0 0 0 calc(7 * var(--pt)) rgba(20, 161, 102, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(20, 161, 102, 0);
  }
}

.amb-headline {
  position: relative;
  font-size: calc(28 * var(--pt));
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.12;
  color: var(--codex-fg);
}

.amb-metrics {
  position: relative;
  display: flex;
  align-items: baseline;
  gap: calc(32 * var(--pt));
}

.amb-metric {
  display: flex;
  flex-direction: column;
}

.amb-number {
  font-size: calc(50 * var(--pt));
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
  background: linear-gradient(135deg, var(--codex-grad-2), var(--codex-grad-3));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.amb-card.is-highlight .amb-number {
  background: none;
  -webkit-background-clip: initial;
  background-clip: initial;
  color: #ffffff;
}

.amb-label {
  margin-top: calc(4 * var(--pt));
  font-size: calc(14 * var(--pt));
  font-weight: 500;
  color: var(--codex-fg-muted);
}

.amb-card.is-highlight .amb-label {
  color: rgba(255, 255, 255, 0.85);
}

.amb-copy {
  position: relative;
  margin: 0;
  font-size: calc(14.5 * var(--pt));
  font-weight: 500;
  line-height: 1.35;
  color: var(--codex-fg-muted);
}

.amb-card.is-highlight .amb-copy {
  color: rgba(255, 255, 255, 0.92);
}

.amb-tags {
  display: flex;
  flex-wrap: wrap;
  gap: calc(8 * var(--pt));
}

.amb-tags span {
  padding: calc(4 * var(--pt)) calc(11 * var(--pt));
  border-radius: 999px;
  background: var(--codex-accent-soft);
  color: var(--codex-accent);
  font-size: calc(12.5 * var(--pt));
  font-weight: 600;
}
</style>
