// Texts and addresses of the live build (slides 9 to 17).
// Change a value here and every slide that shows it follows.

/** The prompt that builds the café bill splitter. "The prompt" shows it and copies it. */
export const WORKSHOP_PROMPT = '@Sites Build a one-page Vienna café bill splitter. Start with a €72 bill, three people and no tip. Let visitors change the bill, people and tip, then show what each person pays in euros. Use large controls.'

/**
 * The four steps of the live build, in order. "Build it with me" and "Your turn" draw them as
 * cards. The marker in the corner of the four step slides shows which step is on.
 */
export const BUILD_STEPS = [
  { name: 'Prompt', what: 'Say what you want' },
  { name: 'Preview', what: 'Try it in private' },
  { name: 'Change', what: 'Ask for one thing' },
  { name: 'Share', what: 'Publish and send the link' },
]

/**
 * The three changes the room votes on in step 3. `request` is the message for ChatGPT: a click
 * on the choice's card copies it. Each request says what to expect, so the change can be tested.
 */
export const CHANGE_CHOICES = [
  {
    name: 'Round up',
    what: 'Nobody counts cents',
    request: 'Add a "Round up" switch. When it is on, each person pays the next whole euro. For example, €72 for five people is €14.40 each, so it shows €15 each.',
  },
  {
    name: 'Who pays?',
    what: 'One person pays it all',
    request: 'Add a "Who pays?" button. It picks one of the people at random and shows that this person pays the whole bill, for example "Person 2 pays €72.00".',
  },
  {
    name: 'Viennese look',
    what: 'Dark wood and marble',
    request: 'Make it look like a classic Viennese coffee house: dark wood, a marble table and warm cream paper. Keep every control and every number as it is.',
  },
]

/** Where the published deck lives. The QR codes to the prompt and the resources start with it. */
const DECK_URL = 'https://mrlesk.com/talks/codex/chatgpt-sites/'

/** The slide with the prompt to copy. `your-prompt` is the `routeAlias` of pages/11-prompt.md. */
export const PROMPT_URL = `${DECK_URL}your-prompt`

/** The page behind the closing QR code. `workshop-resources` is the `routeAlias` of pages/17. */
export const RESOURCES_URL = `${DECK_URL}workshop-resources`

/**
 * The finished café bill splitter on ChatGPT Sites. It is public, so the room can open it from
 * the QR code on "Publish and share". To change this Site, ask Codex with its Sites plugin
 * (`@Sites`), then save the new page as public/bill-splitter/index.html.
 */
export const LIVE_SITE_URL = 'https://vienna-cafe-bill-splitter.mrlesk.chatgpt.site/'

/** The same address as people read it: no "https://" and no slash at the end. */
export const LIVE_SITE_ADDRESS = LIVE_SITE_URL.replace('https://', '').replace(/\/$/, '')

/**
 * A copy of that Site that ships with the deck. "What we build" shows it in a frame, so the
 * slide works even when the room's network is slow.
 */
export const DEMO_URL = `${import.meta.env.BASE_URL}bill-splitter/index.html`
