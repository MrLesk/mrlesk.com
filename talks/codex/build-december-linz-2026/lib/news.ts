import chatgpt from '../openai/chatgpt-black.svg'
import codex from '../openai/codex-black.svg'
import openai from '../openai/openai-black.svg'

// Each topic has a full slide and a shorter line for the final overview.
export const NEWS = [
  {
    scene: 'astra',
    logo: openai,
    title: 'GPT-6.3 Astra',
    body: 'Show Astra a screen recording. It can hear your explanation, follow the action and help fix the bug.',
    recap: 'Code, design, audio and video',
  },
  {
    scene: 'codex',
    logo: codex,
    title: 'Persistent mode',
    body: 'Give Codex a goal. It can keep building, running tests and fixing what fails without another prompt.',
    recap: 'Codex keeps working toward a goal',
  },
  {
    scene: 'skydive',
    logo: chatgpt,
    title: 'Skydive',
    body: 'Tell your Mac what to do. Steer it by voice or text as it clicks, types and scrolls across apps.',
    recap: 'Guide your Mac by voice or text',
  },
  {
    scene: 'chat',
    logo: chatgpt,
    title: 'Chat + Work',
    body: 'You can now use Work tools in any chat. Plan a meetup, then build its website in the same conversation.',
    recap: 'Turn an idea into a site or slides in one chat',
  },
] as const

export const API_NEWS = [
  {
    scene: 'rally',
    title: 'GPT-6.3 Astra',
    body: 'Astra watched the rally from one angle and used the sound of each hit to estimate the ball’s 3D path.',
    recap: 'Audio input and the video_read tool',
  },
  {
    scene: 'clock',
    title: 'Persistent reasoning',
    body: 'Give Astra up to 24 hours in a single turn to test a solution, spot mistakes and try again.',
    recap: 'Up to 24 hours per turn in the Responses API beta',
  },
  {
    scene: 'agent',
    title: 'Agents API + Outcomes',
    body: 'Give an agent a browser and a goal. A separate evaluator checks its work and guides revisions.',
    recap: 'An evaluator checks the work and guides revisions',
  },
  {
    scene: 'windows',
    title: 'Background windows',
    body: 'Pay less for work that can wait. Choose a completion window for each background request.',
    recap: 'Two hours for 30% off, eight hours for 40% off',
  },
  {
    scene: 'images',
    title: 'GPT-Image-2.6',
    body: 'Make a Linz postcard for each season. Use Sunburst for detail or Flare for speed. Both support SVGs and animated GIFs.',
    recap: 'Sunburst for detail, Flare for speed',
  },
  {
    scene: 'decision',
    title: 'Decisions API',
    body: 'Ask up to 400 questions about text, images or data. Get a choice, a score or a probability.',
    recap: 'Get choices, scores or probabilities for up to 400 questions',
  },
] as const

export type SceneName = (typeof NEWS | typeof API_NEWS)[number]['scene']
