---
layout: default
title: Build your own Site
routeAlias: workshop-resources
---

# Build your own Site

<script setup lang="ts">
import { LIVE_SITE_URL } from '../lib/workshop'

const base = import.meta.env.BASE_URL
</script>

<ul class="resource-links">
  <li><a :href="`${base}your-prompt`">Copy the prompt</a></li>
  <li><a :href="LIVE_SITE_URL">Open the café bill splitter</a></li>
  <li><a :href="`${base}your-first-site`">See how Sites works, slide by slide</a></li>
  <li><a href="https://learn.chatgpt.com/docs/sites">Read OpenAI's guide to Sites</a></li>
</ul>

<p class="kicker">Sites needs ChatGPT Plus, Pro or Business.</p>

<style>
.resource-links {
  font-size: calc(23 * var(--pt));
  margin-bottom: calc(24 * var(--pt));
  line-height: 1.65;
}
</style>

<!--
Not shown in the session. The QR code on "Thank you" opens this slide on people's phones.
-->
