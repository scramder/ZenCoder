export enum ModelType {
  FLASH_IMAGE = 'gemini-2.5-flash-image',
  PRO_IMAGE = 'gemini-3-pro-image-preview',
}

export enum AspectRatio {
  SQUARE = '1:1',
  LANDSCAPE = '16:9',
  PORTRAIT = '9:16',
  PORTRAIT_3_4 = '3:4',
  LANDSCAPE_4_3 = '4:3',
}

export interface GenerationConfig {
  prompt: string;
  model: ModelType;
  aspectRatio: AspectRatio;
}

export interface GeneratedImage {
  url: string;
  timestamp: number;
  config: GenerationConfig;
}

export interface AIStudioWindow {
  aistudio?: {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  };
}