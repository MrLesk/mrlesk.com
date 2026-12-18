# Codex Community Build · Linz

Slidev deck for Alex Gavrilescu's opening and closing of the first Codex Community Build in Linz
at JKU Science Park 1, room MT127 (Friday 18 December 2026, co-organized with Young AI Leaders
Linz and Andreas Patuzzi). It uses the Codex light theme (`slidev-theme-codex` at the repository
root).

Read https://sli.dev/llms.txt before changing how Slidev itself is used.

## Run it

```bash
bun install
bun run dev      # opens the deck in the browser
bun run build    # production build in ./dist
```

The presenter view is at `/presenter`. Speaker notes live in each page file, with a `[click]` mark
where a click belongs.

## The event

| When | Slides | What happens |
| --- | --- | --- |
| 15:45 to 16:10 | 1 | on screen while doors open and people arrive |
| 16:10 to 16:30 | 2 to 7 | kickoff; after slide 5, hand over to Andreas Patuzzi (Young AI Leaders Linz) and resume at slide 6 |
| 16:30 to 19:45 | 8 | stays on screen during matchmaking and build time (live clock + QR) |
| 20:15 to 20:45 | 9 | stays on screen during participant presentations |
| 20:45 | 10 to 12 | closing thank-yous and see you next year |
| 20:45 to 21:30 | 13 | stays on screen during networking |

## Slides

`slides.md` holds the deck settings and slide order. Each slide is one file in `pages/`, numbered
by its position in the deck.

| Page | Slide | Component | Clicks |
| --- | --- | --- | --- |
| `01-cover.md` | Codex Community Build | theme cover | 0 |
| `02-ambassador-program.md` | OpenAI Codex Ambassadors | `AmbassadorOverview` | 4 |
| `03-news.md` | OpenAI news | `NewsCards`, `MiniScene`, `ChatWorkMerge` | 5 |
| `04-api.md` | OpenAI API updates | `NewsCards`, `MiniScene`, `TennisRally` | 6 |
| `05-thank-you-yail.md` | Thank you, Young AI Leaders Linz | `GradientStage` | 0 |
| `06-agenda.md` | Agenda | `AgendaTimeline` | 0 |
| `07-before-you-start.md` | Before you start | `RoomGuide` | 0 |
| `08-build-time.md` | Build time | `DayPartStage` | 0 |
| `09-presentation-time.md` | Presentation time | `DayPartStage` | 0 |
| `10-thank-you-staff.md` | Thank you, team | `GradientStage` | 0 |
| `11-thank-you-hosts.md` | Thanks again, hosts | `GradientStage` | 0 |
| `12-see-you-next-year.md` | See you next year | `GradientStage`, `ConfettiRain` | 0 |
| `13-drinks-and-friends.md` | Drinks and friends | `AuroraBackdrop`, `FloatingBits`, `BigLine` | 0 |

Never add a line called `presenter` to the first frontmatter block of `slides.md`. The theme's
cover layout reads its footer from `presenter:` in `pages/01-cover.md`, while a deck-level
`presenter` setting disables Slidev's presenter view.

## Where to change what

- **Agenda, areas, ambassador stats and platform URL**: `lib/event.ts`.
- **OpenAI news and API updates**. Edit the titles and descriptions in `lib/news.ts`. On slide 3,
  press once to move from the December title to Astra. Slide 4 starts with the tennis demo.
  Each section ends on a recap. Speaker notes follow the same click order.
- **Shared colours and motion curves**: `--deck-` variables in `style.css`.

## Rehearse the live clock

On any day other than `2026-12-18`, the live clock on Agenda, Build time, and Presentation time is
hidden. Pass `?now=` to pin the clock during rehearsal:

```text
http://localhost:3030/6?now=2026-12-18T17:45
http://localhost:3030/8?now=2026-12-18T17:45
```

## Sources

Facts and numbers were checked on `2026-12-17` against:
- `developers.openai.com/community/codex-ambassadors` and `/directory`
- `developers.openai.com/api/docs/changelog`
- `learn.chatgpt.com/docs/features/skydive` and `developers.openai.com/codex/long-running-work`
- `learn.chatgpt.com/docs/whats-new/gpt-63-astra` and `/chat-and-work`
- `luma.com/codex-4dkc` and `codex-events.com/events/codex-build-linz-2026-12-18`

## Artwork on slides 3 and 4

The deck uses local copies of the following OpenAI materials. The logos and artwork belong to OpenAI.
The films loop silently while the topic is on screen.

- [OpenAI brand assets](https://openai.com/brand/) supply the original OpenAI wordmarks, Blossom,
  ChatGPT and Codex SVGs with their built-in spacing.
- [OpenAI news](https://openai.com/) supplies the [Astra launch film](https://cdn.openai.com/ctf-cdn/bf58ef4d-444d-4a07-9dd6-082405b9b696/Astra_Hero-1x1.mp4)
  and [Skydive animation](https://cdn.openai.com/ctf-cdn/2cc695f3-1998-4883-a117-8e761629da91/OAI_Skydive_Blog_ArtCard_1x1_261213.mp4).
  The stills come from [Astra](https://learn.chatgpt.com/docs/whats-new/gpt-63-astra)
  and [Meet Skydive](https://openai.com/index/meet-skydive/).
- [Long-running work](https://learn.chatgpt.com/docs/long-running-work) supplies the Codex model picker
  and [wallpaper](https://developers.openai.com/images/codex/codex-wallpaper-1.webp).
- [Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) supplies the
  simulated tennis video, poster and replay data. `openai/tennis-rally.json` holds the demo’s ball
  positions in 1920 × 1080 pixels at 24 frames per second, plus its racket hit and bounce times
  in seconds. The yellow trail and marks follow the video locally. Exports and reduced motion
  use frame 100 (`tennis-return.webp`) with the corresponding trail and full totals.
- The [Chat and Work](https://learn.chatgpt.com/docs/whats-new/chat-and-work) animation shows the
  two tabs merging into a single prompt. It plays once on entry and holds on the Linz example.
- The four postcards in `linz/` are original AI illustrations made for this talk. They show the
  [Pöstlingbergbahn](https://www.linztourismus.at/de/freizeit/linz-entdecken/aktivitaeten/rundfahrten/poestlingbergbahn)
  in spring, July’s [Pflasterspektakel](https://www.linz.at/medienservice/2026/202607_136190.php),
  the [Ars Electronica Festival](https://ars.electronica.art/center/en/events/ars-electronica-festival-2026/)
  in September and the [Hauptplatz Christmas market](https://www.linztourismus.at/en/leisure/discover-linz/events/christmas/markets)
  in December.
- Decisions API uses the December postcard to show how a travel app could tag images by time
  of day, event and season. The tags and venue review are illustrative examples.
