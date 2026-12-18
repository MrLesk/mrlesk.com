// Today's event: the Codex Community Build in Linz at JKU Science Park 1 (room MT127).
// The agenda, areas and numbers match the event pages on Luma and codex-events.com (checked 2026-12-17).

/** The day of the event. The live clock on "Agenda", "Build time" and "Presentation time" only runs on this day. */
export const EVENT_DAY = '2026-12-18'

/** Direct link to today's Linz event on codex-events.com for the QR codes. */
export const PLATFORM_URL = 'https://codex-events.com/events/codex-build-linz-2026-12-18'
export const PLATFORM_LABEL = 'codex-events.com'

export const ROOM_NAME = 'MT127'
export const AREA_COUNT = 6

/** Numbers for the OpenAI Codex Ambassadors overview slide. */
export const AMBASSADOR_NUMBERS = {
  /** Verified on developers.openai.com/community/codex-ambassadors/directory on 2026-12-17. */
  globalAmbassadors: 220,
  globalCountries: 63,
  regionalLeads: 14,
  /** Vienna 2026 totals from the November build deck (1,516 sign-ups across 7 events). */
  viennaEvents: 7,
  viennaSignUps: 1500,
  /** Registered guests on luma.com/codex-4dkc on 2026-12-17. */
  linzSignUps: 172,
}

/** A part of the day on the agenda ribbon. Times are 24-hour clock times, for example "17:00". */
export interface AgendaBlock {
  start: string
  end: string
  title: string
  /** Sets the colour of the block. */
  kind: 'setup' | 'build' | 'break' | 'show' | 'social'
}

export const AGENDA: AgendaBlock[] = [
  { start: '16:30', end: '17:00', title: 'Match & credits', kind: 'setup' },
  { start: '17:00', end: '19:45', title: 'Build together', kind: 'build' },
  { start: '19:45', end: '20:15', title: 'Pizza', kind: 'break' },
  { start: '20:15', end: '20:45', title: 'Demos', kind: 'show' },
  // Networking runs until closing at 21:30 and fades out visually on the ribbon.
  { start: '20:45', end: '21:30', title: 'Photo & networking', kind: 'social' },
]

/** An optional workshop that runs during build time. Empty for Linz. */
export interface Workshop {
  start: string
  end: string
  title: string
  room: string
}

export const WORKSHOPS: Workshop[] = []

/** Where the people of one challenge or open track sit inside MT127. */
export interface RoomRoute {
  name: string
  rooms: string[]
}

/** The challenges, in the order of their numbers on "Before you start". */
export const CHALLENGES: RoomRoute[] = [
  { name: 'Explorable 3D scene', rooms: ['Area 1'] },
  { name: 'One-minute game', rooms: ['Area 2'] },
  { name: 'A site someone can use', rooms: ['Area 3'] },
  { name: 'A working app or agent', rooms: ['Area 4'] },
]

export const OPEN_TRACKS: RoomRoute[] = [
  { name: 'Technical', rooms: ['Area 5'] },
  { name: 'Non-technical', rooms: ['Area 6'] },
]

/** Turns a clock time such as "17:00" into minutes since midnight. */
export function minutesOf(clockTime: string): number {
  const [hours, minutes] = clockTime.split(':').map(Number)
  return hours * 60 + minutes
}

/** Minutes since midnight of `now`, or null when `now` is not on the day of the event. */
export function eventMinutes(now: Date): number | null {
  const day = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  return day === EVENT_DAY ? now.getHours() * 60 + now.getMinutes() : null
}

/** Formats minutes as a short length of time, for example "45 min" or "1 h 20 min". */
export function formatMinutes(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return `${rest} min`
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`
}
