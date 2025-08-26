
"use client";

import React, { useState, useRef } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Sparkles, Palette, Image as ImageIcon, Upload, FileUp } from "lucide-react";

import { handleGenerateSlidesAction } from "@/app/actions";
import { reelCrafterFormSchema, type ReelCrafterFormValues, type SlideContent } from "@/lib/types";
import { DEFAULT_FORM_VALUES, SLIDE_SIZES, BACKGROUND_IMAGES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CarouselPreview } from "@/components/carousel-preview";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import Image from "next/image";

export function ReelCrafter() {
  const [generatedSlides, setGeneratedSlides] = useState<SlideContent[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const carouselContainerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { toast } = useToast();

  const form = useForm<ReelCrafterFormValues>({
    resolver: zodResolver(reelCrafterFormSchema),
    defaultValues: DEFAULT_FORM_VALUES,
    mode: "onBlur",
  });

  const watchedValues = form.watch();

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        form.setValue('backgroundImage', reader.result as string, { shouldValidate: true });
        form.setValue('backgroundType', 'image');
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (values: ReelCrafterFormValues) => {
    setIsLoading(true);
    setGeneratedSlides(null);

    const result = await handleGenerateSlidesAction(values);

    if (result.error) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: result.error,
      });
    } else if (result.slides) {
      setGeneratedSlides(result.slides.map((text) => ({ text })));
      toast({
        title: "Success!",
        description: "Your carousel slides have been generated.",
      });
    }
    
    setIsLoading(false);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <Card>
            <CardHeader>
              <CardTitle>1. Craft Your Content</CardTitle>
              <CardDescription>
                Provide the details for the AI to generate your carousel text.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="prompt"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Main Prompt</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., '5 tips for improving productivity while working from home'"
                        className="min-h-[100px] resize-y"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <FormField
                  control={form.control}
                  name="hook"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Hook</FormLabel>
                      <FormControl><Input placeholder="e.g., 'Stop procrastinating!'" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="cta"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Call to Action</FormLabel>
                      <FormControl><Input placeholder="e.g., 'Follow for more tips!'" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
            <CardHeader>
              <CardTitle>2. Customize Your Design</CardTitle>
              <CardDescription>
                Select the format and look of your carousel slides.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="numSlides"
                  render={({ field }) => (
                    <FormItem>
                       <FormLabel>Number of Slides: {field.value}</FormLabel>
                      <FormControl>
                         <Controller
                            name="numSlides"
                            control={form.control}
                            render={({ field: { onChange, value } }) => (
                                <Slider
                                    min={2}
                                    max={10}
                                    step={1}
                                    value={[value]}
                                    onValueChange={(vals) => onChange(vals[0])}
                                />
                            )}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="slideSize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Slide Size</FormLabel>
                       <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder="Select a size" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {Object.values(SLIDE_SIZES).map(size => (
                            <SelectItem key={size.value} value={size.value}>{size.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="textColor"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Text Color</FormLabel>
                    <FormControl>
                      <div className="flex items-center gap-2">
                         <Input type="color" className="w-12 h-10 p-1" {...field} />
                         <span className="text-muted-foreground">{field.value}</span>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="backgroundType"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Background Type</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={(value) => {
                           field.onChange(value);
                           // if switching to image, and the current image is the placeholder,
                           // trigger file input
                           if(value === 'image' && watchedValues.backgroundImage === BACKGROUND_IMAGES[0].url) {
                              fileInputRef.current?.click();
                           }
                        }}
                        defaultValue={field.value}
                        className="flex space-x-4"
                      >
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl><RadioGroupItem value="color" /></FormControl>
                          <FormLabel className="font-normal flex items-center gap-2"><Palette className="w-4 h-4"/> Color</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl><RadioGroupItem value="image" /></FormControl>
                           <FormLabel className="font-normal flex items-center gap-2"><ImageIcon className="w-4 h-4"/> Image</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              {watchedValues.backgroundType === 'color' && (
                <FormField
                  control={form.control}
                  name="backgroundColor"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Background Color</FormLabel>
                      <FormControl>
                        <div className="flex items-center gap-2">
                           <Input type="color" className="w-12 h-10 p-1" {...field} />
                           <span className="text-muted-foreground">{field.value}</span>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
               {watchedValues.backgroundType === 'image' && (
                <FormItem>
                  <FormLabel>Background Image</FormLabel>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="relative group">
                            <Image
                                src={watchedValues.backgroundImage}
                                alt="Current background"
                                width={100}
                                height={100}
                                className="w-full h-auto aspect-[4/5] object-cover rounded-md"
                            />
                             <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-md"
                              >
                                <FileUp className="w-8 h-8 text-white mb-1" />
                                <span className="text-xs text-white">Change Image</span>
                              </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="flex flex-col items-center justify-center text-center p-2 rounded-md border-2 border-dashed hover:border-primary transition-colors"
                        >
                          <FileUp className="w-8 h-8 text-muted-foreground mb-1" />
                          <span className="text-sm text-muted-foreground">Upload Image</span>
                        </button>
                    </div>

                    <FormControl>
                      <Input 
                        type="file"
                        className="hidden" 
                        ref={fileInputRef}
                        accept="image/png, image/jpeg, image/gif"
                        onChange={handleImageUpload}
                      />
                    </FormControl>
                  <FormMessage />
                </FormItem>
              )}

            </CardContent>
            <CardFooter>
               <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
                ) : (
                  <><Sparkles className="mr-2 h-4 w-4" /> Generate Carousel</>
                )}
              </Button>
            </CardFooter>
          </Card>

          <div className="lg:sticky top-8">
            <CarouselPreview
              isLoading={isLoading}
              slides={generatedSlides}
              template={watchedValues}
              containerRef={carouselContainerRef}
              numSlides={watchedValues.numSlides}
            />
          </div>
        </div>
      </form>
    </Form>
  );
}
