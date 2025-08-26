'use server';

import { generateSlideText } from '@/ai/flows/generate-slide-text';
import type { ReelCrafterFormValues } from '@/lib/types';

export async function handleGenerateSlidesAction(
  values: ReelCrafterFormValues
): Promise<{ slides: string[] } | { error: string }> {
  try {
    const result = await generateSlideText({
      prompt: values.prompt,
      numSlides: values.numSlides,
      hook: values.hook,
      cta: values.cta,
      slideSize: values.slideSize,
    });
    
    if (!result || !result.slides || result.slides.length === 0) {
        return { error: 'AI failed to generate slides. Please try again or refine your prompt.' };
    }

    // Ensure the number of slides matches the request
    if (result.slides.length !== values.numSlides) {
        console.warn(`AI generated ${result.slides.length} slides, but ${values.numSlides} were requested.`)
        // We will return what AI provided, but this could be handled differently.
    }

    return { slides: result.slides };
  } catch (e) {
    console.error('Error generating slides:', e);
    const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
    return { error: `Failed to generate slides. ${errorMessage}` };
  }
}
