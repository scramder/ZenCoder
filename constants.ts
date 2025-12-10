import { AspectRatio, ModelType } from "./types";

export const DEFAULT_PROMPT = `A digital 2D illustration of a serene young man with light skin, levitating in a meditative lotus pose at the center of a glowing yellow-orange vortex. He looks peaceful with closed eyes. Surrounding him on the left are floating code windows, HTML/CSS/JS symbols, and programming elements. On the right are technology-related devices such as cables, a router, a smartphone, and a laptop, all being pulled toward the glowing center like stretched objects affected by a gravitational field. Stylized in colorful, vibrant cyberpunk-anime aesthetics with neon tones, dynamic lighting, smooth shading, and energetic perspective streaks converging toward the center.`;

export const INITIAL_CONFIG = {
  prompt: DEFAULT_PROMPT,
  model: ModelType.FLASH_IMAGE,
  aspectRatio: AspectRatio.SQUARE,
};

export const ASPECT_RATIOS = [
  { value: AspectRatio.SQUARE, label: 'Square (1:1)', icon: '▢' },
  { value: AspectRatio.LANDSCAPE, label: 'Landscape (16:9)', icon: '▭' },
  { value: AspectRatio.PORTRAIT, label: 'Portrait (9:16)', icon: '▯' },
];