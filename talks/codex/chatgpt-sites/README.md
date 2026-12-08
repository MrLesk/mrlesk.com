# ChatGPT Sites

Slidev deck for Alex Gavrilescu's session at Vienna Build Day (Saturday 28 November 2026, Main
room, 11:10 to 11:40): a presentation of ChatGPT Sites, followed at once by a live build. Alex
builds one Site on the big screen in four steps. The room watches, votes on one change and
opens the result on a phone. People with ChatGPT Plus, Pro or Business can build along. The deck
uses the Codex light theme (`slidev-theme-codex` at the repository root).

The presentation follows the storyboard and the wording of Alex's earlier deck on the same topic,
made for the DevDay Community Hackathon in Berlin:
https://chatgpt-sites-devday-exchange.mrlesk.chatgpt.site.

Read https://sli.dev/llms.txt before changing how Slidev itself is used.

## Run it

```bash
bun install
bun run dev      # opens the deck in the browser
bun run build    # production build in ./dist
```

The presenter view is at `/presenter`. The speaker notes are in each page file, with a `[click]`
mark where a click belongs and a `⏱` mark for the minute the slide should start.

## Slides

`slides.md` holds the settings of the deck and the order of the slides. Each slide is one file in
`pages/`, and a page's number is its place in the deck. Each animated slide has one component in
`components/`.

| Page | Slide | Component | Clicks |
| --- | --- | --- | --- |
| `01-get-ready.md` | Want to build along? | `GetReadyStage` | 0 |
| `02-cover.md` | ChatGPT Sites | `SitesPromptLoop` | 0 |
| `03-first-site.md` | Your first site | `FirstSiteStage` | 3 |
| `04-visibility.md` | Visibility | `VisibilityStage` | 2 |
| `05-custom-domain.md` | Custom domain | `DomainStage` | 2 |
| `06-storage-and-database.md` | Storage & database | `StorageStack` | 2 |
| `07-automations.md` | Automations | `AutomationStage` | 2 |
| `08-plans-and-limits.md` | Plans & limits | `PlanStage` | 2 |
| `09-what-we-build.md` | What we build | `LiveSiteFrame` | 0 |
| `10-build-with-me.md` | Build it with me | `BuildSteps` | 0 |
| `11-prompt.md` | The prompt | `PromptTemplate` | 0 |
| `12-preview.md` | The preview | `PreviewTest` | 0 |
| `13-one-change.md` | One change | `ChangeVote` | 0 |
| `14-publish-and-share.md` | Publish and share | `PublishFlow` | 0 |
| `15-your-turn.md` | Your turn | `BuildSteps` | 0 |
| `16-thanks.md` | Thank you | `QrCard` | 0 |
| `17-workshop-resources.md` | Build your own Site | none | 0 |

Slide 1 is on screen while people sit down. Slides 2 to 8 are the presentation, slides 9 to 15
the live build, and slide 16 closes the session. Slide 17 is not shown: the QR code on slide 16
opens it on people's phones.

To add a slide, give its page the number of its place, rename the pages after it, and list it in
`slides.md`. Then move the `⏱` marks of the slides after it (see "The 30 minutes").

The comment at the top of each component says what the slide does.

Never add a line called `presenter` to the first block of `slides.md`. The theme's cover layout
reads its footer text from a frontmatter line of that name, which is why the cover page has
one. Slidev has a deck setting with the same name, and in the first block it switches off
Slidev's presenter view.

## The 30 minutes

| Minute | Clock | Slides | What happens |
| --- | --- | --- | --- |
| before 0:00 | before 11:10 | 1 Want to build along? | people sit down |
| 0:00 | 11:10 | 2 to 8, the presentation | Alex presents |
| 0:08 | 11:18 | 9 What we build | Alex shows the finished Site in the slide |
| 0:09 | 11:19 | 10 Build it with me | Alex names the four steps |
| 0:10 | 11:20 | 11 The prompt | Alex sends the prompt in ChatGPT |
| 0:12 | 11:22 | 12 The preview | Alex tries the preview: €24 for three, €18 for four |
| 0:15 | 11:25 | 13 One change | the room votes, Alex sends the winner |
| 0:19 | 11:29 | 14 Publish and share | Alex publishes, the room scans the code |
| 0:22 | 11:32 | 15 Your turn | Alex sums up |
| 0:23 | 11:33 | 16 Thank you | questions until 11:40 |

The seven minutes of questions are also the reserve. A build in ChatGPT can take a few minutes,
and there are two of them: the Site in step 1 and the change in step 3.

A time lives in two places. When you change one, change both: the `⏱` mark in the page's
speaker notes, and this table.

## The live build on stage

From slide 10 on, the talk happens in two windows: the deck and ChatGPT. Every step has one
slide. It says what the step is, and it stays up while ChatGPT works.

Before the session:

- Open ChatGPT, switch to Work, and check that `@Sites` appears when you type it.
- Open the deck in a browser where **Copy prompt** works. Try the button once.
- Send the prompt once at home to see what it builds and how long it takes.

During the session:

1. **The prompt** (slide 11). Press **Copy prompt**, paste it in ChatGPT Work and send it. People
   who build along scan the code: it opens the same slide on their screen.
2. **The preview** (slide 12). Stay on the slide while ChatGPT builds. Then try the preview with
   the two checks on the slide.
3. **One change** (slide 13). Count the hands for A, B and C. Click the winning card: that copies
   its message and shows it under the cards. Paste it in ChatGPT and send it.
4. **Publish and share** (slide 14). Publish in ChatGPT, open Share and choose Public. The code
   on the slide opens the Site that was built from the same prompt before the session, because
   the address of a Site made on stage is not known in advance.

If a build takes too long, go on to the next slide and keep talking. The finished Site on slide 9
is the backup: use it to show what the preview will look like.

## The café bill splitter

The example of the live build is one Site with two copies:

- **The live Site** is https://vienna-cafe-bill-splitter.mrlesk.chatgpt.site/. It is public: anyone
  with the link can open it without a sign-in. The QR code on slide 14 and the resources page
  link to it. Its address is `LIVE_SITE_URL` in `lib/workshop.ts`.
- **The copy in the deck** is `public/bill-splitter/index.html`. Slide 9 shows it in a frame, so
  the slide works even when the room's network is slow. Its address is `DEMO_URL`.

Never edit the copy by hand. To change the Site, ask Codex with its Sites plugin, for example
`codex exec "@Sites Change the Vienna café bill splitter so that ..."`. Then save the new page as
the copy:

```bash
curl -s https://vienna-cafe-bill-splitter.mrlesk.chatgpt.site/ -o public/bill-splitter/index.html
```

The saved page ends with a short script that the Site's host adds. It does no harm in the copy.

After using a control inside the frame on slide 9, click the slide's heading to give the keyboard
back to the deck.

## How the motion works

Each kind of motion has one way to build it.

- **Entrances** are plain CSS animations (`sites-rise` and `sites-pop` in `style.css`). Slidev
  hides every slide but the current one with `display: none`, so an animation starts again each
  time its slide is shown. No script is needed.
- **Clicks** go through `composables/useSlideSteps.ts`. A component calls `useSlideSteps(2)` and
  puts `stepClasses` on its root element. That adds the class `s1` after the first click and `s2`
  after the second. The CSS then describes each step with a transition, for example
  `.s2 .domain-card { ... }`. A click back removes the class, so the step undoes itself. The
  number given to `useSlideSteps` must be the same as `clicks:` in the page's frontmatter.
- **Typing** goes through `composables/useTypewriter.ts`. `useTypedOnStep` types a text when the
  presenter clicks forward onto its step. In the overview, in the presenter's preview of the next
  slide and in exports the whole text is simply there.
- **Loops** keep a slide alive while it stays up: the steps that light up one after another on
  "Want to build along?" and on "Publish and share". They are CSS animations that repeat forever.
  Elements take turns through a `--order` number that sets each one's delay.
- **Buttons on a slide** ("Copy prompt", the vote cards, "Reset demo") are ordinary buttons, not
  Slidev clicks. Each one ends its click with `releaseFocus` from `lib/focus.ts`, so the keyboard
  moves the slides again right away.
- **The running day** on "Automations" is the one place where a script moves things frame by
  frame. `AutomationStage.vue` keeps the made-up time in `hoursSinceMonday` and draws the clock,
  the sky and the runs from it.

A delay belongs on the rule of the step that starts it (`.s2 .thing { transition-delay: ... }`),
never on the base rule. That way things come in one after another, and a click back hides them
all at once.

The theme sets the margins of every paragraph on a slide. To put space above a line such as
`.kicker` or `.aside`, give the element above it a bottom margin.

## Where to change what

- **The live build's words**: `lib/workshop.ts`. It holds the prompt, the four steps, the three
  changes to vote on, and the addresses of the Site and of the deck.
- **The example Site** that the presentation follows (its name, headline and addresses):
  `lib/example-site.ts`. Its picture is `components/MiniSite.vue`, and the map in it is
  `components/MapArt.vue`.
- **The schedule on "Automations"**: `TASK` and `RUN_HOUR` in `components/AutomationStage.vue`.
- **Colours and motion curves shared by the mock screens**: the `--sites-` variables at the top of
  `style.css`. The theme's own colours start with `--codex-`.

## Facts on the slides

Checked on 2026-11-25. ChatGPT Sites changes often: on that day, the end of free hosting had
moved by a month since the check three days before. Check these again before each talk.

| Fact | Source |
| --- | --- |
| Start with the word "website" or by mentioning `@Sites`; on the web, select Work | [Help Center: Creating and using ChatGPT Sites](https://help.openai.com/en/articles/20001339-creating-and-managing-chatgpt-sites) |
| New Sites are private; who has access is set under Share | Help Center, same article |
| Add a domain you own in the Site's settings; Sites does not register domains | Help Center, and [Sites docs](https://learn.chatgpt.com/docs/sites) |
| Database: 10 GB per Site. File storage: no fixed storage limit | Help Center |
| Automations: open the Site's Automations, select Create schedule, review the task and timing, confirm. Schedules run in the cloud, can be edited, paused or resumed under Scheduled, and can't use app access a visitor approved | Help Center, section "Schedule updates to a Site"; [release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes), September 29, 2026 |
| Plus, Pro and Business have Sites; Free and Go do not | Help Center |
| Building and editing a Site count toward the plan's Codex usage | Sites docs, "Usage and cost" |
| "You can create as many Sites as you want." | Sites docs, "Usage and cost" |
| Hosting is free through January 31, 2027 | Sites docs, "Usage and cost" |
| OpenAI plans to start charging on February 1, 2027, above a monthly allowance of 125 credits (Plus), 375 (Pro), 125 per seat (Business). The rates are "approximate" | Sites docs, "Usage and cost" |
| On the web, open the preview and select Edit to describe a change | [Walkthrough: Build a shareable site](https://developers.openai.com/training/walkthroughs/build-a-shareable-site) |
| The challenge "A site someone can use" is in room U1-1 (speaker notes of "Your turn") | The event's challenge list on codex-events.com, checked 2026-11-27 |

The schedule's task on "Automations" (new guests from the event's guest list) is our example.
OpenAI's docs give no example.

Only in the speaker notes, because no official page states it: Sites has been available in the
UK, the EEA and Switzerland for Plus and Pro since July 20, 2026. This comes from an article
that quotes a post by OpenAI Developers.

Not checked against the product: the three changes to vote on in `lib/workshop.ts`. Send each one
to ChatGPT before the event and see what it builds and how long it takes.

## Publishing

The deck is listed in `deploy/talks.json`. A push to `main` that changes it publishes it at
https://mrlesk.com/talks/codex/chatgpt-sites/: GitHub Actions builds it, and the Raspberry Pi
picks up the new release within five minutes (see `deploy/README.md`). It is unlisted: the
site's Talks page does not link to it, so people only reach it through its address or the QR
codes.

The QR codes on slides 11 and 16 lead to the published deck. They only open the new slides once
the deck is published.
