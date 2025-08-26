"use client";

import React, { useCallback, useState } from "react";
import { toPng } from "html-to-image";
import { Download, CameraOff, Loader2 } from "lucide-react";
import type { ReelCrafterFormValues, SlideContent } from "@/lib/types";
import { SLIDE_SIZES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Skeleton } from "@/components/ui/skeleton";
import { SlideCard } from "@/components/slide-card";

interface CarouselPreviewProps {
  isLoading: boolean;
  slides: SlideContent[] | null;
  template: ReelCrafterFormValues;
  containerRef: React.RefObject<HTMLDivElement>;
  numSlides: number;
}

export function CarouselPreview({ isLoading, slides, template, containerRef, numSlides }: CarouselPreviewProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  
  const handleDownload = useCallback(async () => {
    if (!containerRef.current || !slides) return;

    setIsDownloading(true);
    try {
      const slideNodes = containerRef.current.querySelectorAll('.slide-card-container');
      
      if (slideNodes.length === 0) {
          throw new Error("Could not find any slides to download.");
      }

      for (let i = 0; i < slides.length; i++) {
        const slideNode = slideNodes[i] as HTMLElement;
        
        if (!slideNode) {
          console.warn(`Could not find slide node for index ${i}. Skipping.`);
          continue;
        }

        const dataUrl = await toPng(slideNode, {
          cacheBust: true,
          pixelRatio: 2, // Increased from 1 to 2 for higher resolution
          skipFonts: true,
        });

        const link = document.createElement('a');
        link.download = `slide-${i + 1}.png`;
        link.href = dataUrl;
        link.click();
        await new Promise(resolve => setTimeout(resolve, 200)); 
      }
    } catch (error) {
      console.error("Oops, something went wrong!", error);
    } finally {
      setIsDownloading(false);
    }
  }, [containerRef, slides]);


  const slideSizeClassName = SLIDE_SIZES[template.slideSize]?.className || SLIDE_SIZES.portrait.className;

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-4 md:p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Preview</h3>
          {slides && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownload}
              disabled={isDownloading}
            >
              {isDownloading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Download className="mr-2 h-4 w-4" />
              )}
              Export PNGs
            </Button>
          )}
        </div>

        <div className="bg-muted/40 rounded-lg p-4 flex justify-center items-center">
          {isLoading ? (
            <Carousel className="w-full max-w-xs">
              <CarouselContent>
                {Array.from({ length: numSlides }).map((_, index) => (
                  <CarouselItem key={index}>
                    <div className="p-1">
                      <Skeleton className={slideSizeClassName} />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          ) : slides ? (
             <div ref={containerRef}>
              <Carousel className="w-full max-w-xs" opts={{ loop: true }}>
                <CarouselContent>
                  {slides.map((slide, index) => (
                    <CarouselItem key={index}>
                      <div className="p-1">
                        <SlideCard
                          text={slide.text}
                          template={template}
                          slideNumber={index + 1}
                          totalSlides={slides.length}
                          isHookOrCta={index === 0 || index === slides.length - 1}
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious type="button"/>
                <CarouselNext type="button"/>
              </Carousel>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-96">
              <CameraOff className="w-16 h-16 mb-4" />
              <h4 className="text-lg font-semibold">Your carousel will appear here</h4>
              <p className="text-sm">Fill out the form and click "Generate" to see the magic.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
