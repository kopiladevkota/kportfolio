import type { Picture } from './types';

// Generated list of exported images: intrinsic size and the widths on disk.
// Add an entry when you add an image (see README, "Add a project").
export const images = {
  'projects/automl-cover': { width: 960, height: 640, widths: [480, 960] },
  'projects/automl-architecture': { width: 960, height: 640, widths: [480, 960] },
  'projects/automl-models': { width: 960, height: 565, widths: [480, 960] },
  'projects/automl-model-details': { width: 960, height: 715, widths: [480, 960] },
  'projects/automl-prediction': { width: 960, height: 526, widths: [480, 960] },
  'projects/intellexa': { width: 1592, height: 958, widths: [480, 960, 1400] },
  'projects/intellexa-usecase': { width: 929, height: 605, widths: [480, 929] },
  'projects/intellexa-voice': { width: 1918, height: 1007, widths: [480, 960, 1400] },
  'projects/medical-chatbot': { width: 1901, height: 1002, widths: [480, 960, 1400] },
  'projects/youtube-flow': { width: 795, height: 384, widths: [480, 795] },
  'projects/olympics': { width: 1389, height: 904, widths: [480, 960, 1389] },
  'projects/olympics-heatmap': { width: 1242, height: 987, widths: [480, 960, 1242] },
  'projects/olympics-age': { width: 1236, height: 883, widths: [480, 960, 1236] },
  'projects/poll-api': { width: 1270, height: 647, widths: [480, 960, 1270] },
  'projects/weatherdash': { width: 1376, height: 860, widths: [480, 960, 1376] },
  'blog/automl-agent': { width: 960, height: 640, widths: [480, 960] },
  'blog/agents-messy-reality': { width: 960, height: 640, widths: [480, 960] },
  'blog/irish-ai-visibility': { width: 960, height: 640, widths: [480, 960] },
  'blog/90-day-roadmap': { width: 960, height: 640, widths: [480, 960] },
  'blog/invisible-brand': { width: 960, height: 640, widths: [480, 960] },
  'blog/zero-click': { width: 960, height: 640, widths: [480, 960] },
  'blog/hidden-reason-context': { width: 960, height: 640, widths: [480, 960] },
  'blog/agentic-ai-explained': { width: 960, height: 640, widths: [480, 960] },
  'blog/agents-vs-agentic': { width: 960, height: 640, widths: [480, 960] },
  'blog/citation-tracking': { width: 960, height: 540, widths: [480, 960] },
  'certificates/omway-internship': { width: 1317, height: 1372, widths: [480, 960, 1317] },
  'certificates/nobel-fundamentals': { width: 1400, height: 933, widths: [480, 960, 1400] },
  'certificates/cair-research-writing': { width: 1112, height: 1568, widths: [480, 960, 1112] },
  'certificates/kaggle-intro-ml': { width: 1400, height: 864, widths: [480, 960, 1400] },
} as const;

export type ImageKey = keyof typeof images;


/** Build a Picture from an exported image key, e.g. pic('projects/intellexa', 'alt text'). */
export function pic(key: ImageKey, alt: string, caption?: string): Picture {
  const m = images[key];
  return { src: `/images/${key}`, width: m.width, height: m.height, widths: [...m.widths], alt, caption };
}
