'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating slide text for an Instagram carousel.
 *
 * It includes:
 * - generateSlideText: An async function that orchestrates the slide text generation process.
 * - GenerateSlideTextInput: The input schema for the generateSlideText function.
 * - GenerateSlideTextOutput: The output schema for the generateSlideText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSlideTextInputSchema = z.object({
  prompt: z.string().describe('The main text of the reel to be summarized into slides.'),
  numSlides: z.number().int().min(2).describe('The total number of slides in the carousel.'),
  hook: z.string().optional().describe('The hook for the first slide.'),
  cta: z.string().optional().describe('The call to action for the last slide.'),
  slideSize: z.string().optional().describe('The size of the slide.'),
});
export type GenerateSlideTextInput = z.infer<typeof GenerateSlideTextInputSchema>;

const GenerateSlideTextOutputSchema = z.object({
  slides: z.array(z.string()).describe('An array of generated text for each slide.'),
});
export type GenerateSlideTextOutput = z.infer<typeof GenerateSlideTextOutputSchema>;

const slideTextPrompt = ai.definePrompt({
  name: 'slideTextPrompt',
  input: {
    schema: GenerateSlideTextInputSchema,
  },
  output: {
    schema: GenerateSlideTextOutputSchema,
  },
  prompt: `You are an expert copywriter specializing in creating engaging Instagram carousels.

Your task is to take a long piece of text and summarize it into a series of slides for an Instagram carousel.

- The total number of slides is {{{numSlides}}}.
- The first slide must contain ONLY the provided hook.
- The last slide must contain ONLY the provided call to action.
- The slides in between should be a summary of the main prompt, divided logically across the available slides.

Main Prompt (Text to summarize): {{{prompt}}}
Hook (First Slide Content): {{{hook}}}
Call to Action (Last Slide Content): {{{cta}}}

Generate the text for all {{{numSlides}}} slides. The output must be an array of strings.
`,
});

export async function generateSlideText(input: GenerateSlideTextInput): Promise<GenerateSlideTextOutput> {
  return generateSlideTextFlow(input);
}

const generateSlideTextFlow = ai.defineFlow(
  {
    name: 'generateSlideTextFlow',
    inputSchema: GenerateSlideTextInputSchema,
    outputSchema: GenerateSlideTextOutputSchema,
  },
  async input => {
    const {output} = await slideTextPrompt(input);
    return output!;
  }
);
