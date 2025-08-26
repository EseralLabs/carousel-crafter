
import type { ReelCrafterFormValues } from "./types";

export const SLIDE_SIZES = {
  square: {
    label: 'Square (1:1)',
    value: 'square',
    className: 'w-[320px] aspect-square',
    width: 1080,
    height: 1080,
  },
  portrait: {
    label: 'Portrait (4:5)',
    value: 'portrait',
    className: 'w-[320px] aspect-[4/5]',
    width: 1080,
    height: 1350,
  },
  story: {
    label: 'Story (9:16)',
    value: 'story',
    className: 'w-[280px] aspect-[9/16]',
    width: 1080,
    height: 1920,
  },
};

export const BACKGROUND_IMAGES = [
  { id: '1', url: 'https://placehold.co/1080x1350.png', hint: 'abstract gradient' },
];

export const DEFAULT_FORM_VALUES: ReelCrafterFormValues = {
  prompt: '',
  numSlides: 5,
  slideSize: 'portrait',
  hook: '',
  cta: '',
  textColor: '#ffffff',
  backgroundType: 'color',
  backgroundColor: '#000000',
  backgroundImage: BACKGROUND_IMAGES[0].url,
};
