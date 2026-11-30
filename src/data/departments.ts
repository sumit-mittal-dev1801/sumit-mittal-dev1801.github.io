export type DepartmentId = 'onScreen' | 'behindTheScenes' | 'specialEffects' | 'testScreenings' | 'rigging' | 'onLocation';

export interface Department {
  id: DepartmentId;
  label: string;
  hint: string;
}

// Film-crew names for the usual engineering areas, in the order they appear on a card.
export const departments: Department[] = [
  { id: 'onScreen', label: 'On screen', hint: 'Frontend' },
  { id: 'behindTheScenes', label: 'Behind the scenes', hint: 'Backend' },
  { id: 'specialEffects', label: 'Special effects', hint: 'AI' },
  { id: 'testScreenings', label: 'Test screenings', hint: 'Testing' },
  { id: 'rigging', label: 'Camera & rigging', hint: 'Tooling & performance' },
  { id: 'onLocation', label: 'On location', hint: 'Integrations' },
];

export const FALLBACK_DEPARTMENT_ID: DepartmentId = 'rigging';

// Which department each prop belongs to. Add new props here when a project uses them.
export const departmentByProp: Record<string, DepartmentId> = {
  React: 'onScreen',
  'React Native': 'onScreen',
  Expo: 'onScreen',
  Remix: 'onScreen',
  'Slate (Plate)': 'onScreen',
  Zustand: 'onScreen',
  'Tailwind CSS': 'onScreen',
  'React Router': 'onScreen',
  Recharts: 'onScreen',

  NestJS: 'behindTheScenes',
  'Node.js': 'behindTheScenes',
  MongoDB: 'behindTheScenes',
  Redis: 'behindTheScenes',
  'REST APIs': 'behindTheScenes',
  Zod: 'behindTheScenes',
  MMKV: 'behindTheScenes',

  Mastra: 'specialEffects',
  OpenRouter: 'specialEffects',
  'Perplexity Sonar': 'specialEffects',
  Gemini: 'specialEffects',
  'ML Kit OCR': 'specialEffects',
  'Tesseract.js': 'specialEffects',
  Claude: 'specialEffects',
  'Claude Artifacts': 'specialEffects',
  'Claude routines': 'specialEffects',

  Vitest: 'testScreenings',
  'React Testing Library': 'testScreenings',
  Playwright: 'testScreenings',
  Jest: 'testScreenings',
  'React Native Testing Library': 'testScreenings',

  TypeScript: 'rigging',
  Kotlin: 'rigging',
  Vite: 'rigging',
  WXT: 'rigging',
  'React Profiler': 'rigging',
  'Web Workers': 'rigging',
  'PageSpeed Insights': 'rigging',
  Puppeteer: 'rigging',

  Jira: 'onLocation',
  Slack: 'onLocation',
  Zoom: 'onLocation',
  Splitwise: 'onLocation',
  'Android overlay window': 'onLocation',
  'Android foreground service': 'onLocation',
  Clipboard: 'onLocation',
  'Browser Extension APIs': 'onLocation',
};
