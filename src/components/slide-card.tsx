
"use client";

import { SLIDE_SIZES } from "@/lib/constants";
import type { ReelCrafterFormValues } from "@/lib/types";
import { cn } from "@/lib/utils";
import Image from 'next/image';

interface SlideCardProps {
  text: string;
  template: ReelCrafterFormValues;
  slideNumber: number;
  totalSlides: number;
  isHookOrCta?: boolean;
}

export function SlideCard({ text, template, slideNumber, totalSlides, isHookOrCta = false }: SlideCardProps) {
  const slideSize = SLIDE_SIZES[template.slideSize];
  const slideStyle = {
    backgroundColor: template.backgroundType === 'color' ? template.backgroundColor : 'transparent',
    color: template.textColor,
  };

  const getFontSizeClass = (text: string, isHookOrCta: boolean) => {
    const length = text.length;

    if (isHookOrCta) {
      if (length > 80) return 'text-lg md:text-xl';
      if (length > 50) return 'text-xl md:text-2xl'; // smaller for hook/cta
      return 'text-2xl md:text-3xl';
    }

    if (length > 200) return 'text-xs md:text-sm';
    if (length > 150) return 'text-sm md:text-base';
    if (length > 100) return 'text-base md:text-lg';
    return 'text-lg md:text-xl';
  };

  const fontSizeClass = getFontSizeClass(text, isHookOrCta);

  return (
    <div
      className={cn(
        'slide-card-container relative flex flex-col items-center justify-center p-8 text-center shadow-lg rounded-lg overflow-hidden',
        slideSize.className
      )}
      style={slideStyle}
    >
      {template.backgroundType === 'image' && template.backgroundImage && (
        <Image
          src={template.backgroundImage}
          alt="Background"
          layout="fill"
          objectFit="cover"
          className="z-0"
          data-ai-hint="background image"
        />
      )}
      
      <div className="relative z-20 flex-grow flex items-center justify-center">
        <p className={cn(
          "font-headline font-bold whitespace-pre-wrap",
          fontSizeClass
        )}>
          {text}
        </p>
      </div>

      <div className="absolute bottom-4 right-4 z-20 bg-black/50 text-white text-xs rounded-full px-2 py-1">
        {slideNumber}/{totalSlides}
      </div>
    </div>
  );
}
