
import { z } from "zod";
import { SLIDE_SIZES } from "./constants";

export const reelCrafterFormSchema = z.object({
  prompt: z.string().min(10, { message: "Your prompt must be at least 10 characters long." }).max(5000, { message: "Prompt cannot exceed 5000 characters."}),
  numSlides: z.number().min(2, "You need at least 2 slides.").max(10, "You can have a maximum of 10 slides."),
  slideSize: z.custom<keyof typeof SLIDE_SIZES>((val) =>
    Object.keys(SLIDE_SIZES).includes(val as string)
  , { message: "Please select a valid slide size."}),
  hook: z.string().min(1, { message: "Hook is required." }).max(100, "Hook cannot exceed 100 characters."),
  cta: z.string().min(1, { message: "Call to action is required." }).max(150, "Call to action cannot exceed 150 characters."),
  textColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, "Invalid hex color format."),
  backgroundType: z.enum(["color", "image"], { required_error: "Please select a background type."}),
  backgroundColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, "Invalid hex color format."),
  backgroundImage: z.string().url("Invalid background image URL.").or(z.string().startsWith("data:image/")),
});

export type ReelCrafterFormValues = z.infer<typeof reelCrafterFormSchema>;

export interface SlideContent {
  text: string;
}
