"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Testimonial } from "@/types/content";

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
  className?: string;
}

export function TestimonialsSection({
  testimonials,
  className,
}: TestimonialsSectionProps) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isAnimating, setIsAnimating] = React.useState(false);
  const [announcement, setAnnouncement] = React.useState("");

  const handlePrevious = () => {
    if (isAnimating || testimonials.length <= 1) return;
    setIsAnimating(true);
    const newIndex = currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
    setAnnouncement(`Showing testimonial ${newIndex + 1} of ${testimonials.length}`);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const handleNext = () => {
    if (isAnimating || testimonials.length <= 1) return;
    setIsAnimating(true);
    const newIndex = currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
    setAnnouncement(`Showing testimonial ${newIndex + 1} of ${testimonials.length}`);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const handleDotClick = (index: number) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setAnnouncement(`Showing testimonial ${index + 1} of ${testimonials.length}`);
    setTimeout(() => setIsAnimating(false), 300);
  };

  // Handle keyboard navigation
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowLeft") {
      handlePrevious();
    } else if (event.key === "ArrowRight") {
      handleNext();
    }
  };

  if (testimonials.length === 0) {
    return null;
  }

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section
      id="testimonials"
      className={cn("py-16 md:py-24 bg-background", className)}
      aria-labelledby="testimonials-heading"
      tabIndex={-1}
    >
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2
            id="testimonials-heading"
            className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl mb-4"
          >
            What Our Students Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from our wonderful community of dancers and movers about their
            experiences.
          </p>
        </div>

        {/* Live region for screen reader announcements */}
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {announcement}
        </div>

        {/* Carousel Container */}
        <div
          className="relative max-w-4xl mx-auto"
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="region"
          aria-label="Testimonials carousel"
          aria-roledescription="carousel"
        >
          {/* Navigation Buttons - meet touch target size */}
          {testimonials.length > 1 && (
            <>
              <Button
                variant="outline"
                size="icon"
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-10 rounded-full shadow-md min-w-[44px] min-h-[44px] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                onClick={handlePrevious}
                aria-label="Previous testimonial"
                disabled={isAnimating}
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-10 rounded-full shadow-md min-w-[44px] min-h-[44px] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                onClick={handleNext}
                aria-label="Next testimonial"
                disabled={isAnimating}
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </Button>
            </>
          )}

          {/* Testimonial Card */}
          <Card
            className={cn(
              "transition-opacity duration-300",
              isAnimating ? "opacity-50" : "opacity-100"
            )}
            role="group"
            aria-roledescription="slide"
            aria-label={`Testimonial ${currentIndex + 1} of ${testimonials.length} from ${currentTestimonial.name}`}
          >
            <CardContent className="pt-8 pb-6 px-6 md:px-12">
              <div className="flex flex-col items-center text-center">
                {/* Quote Icon */}
                <Quote className="h-10 w-10 text-primary/30 mb-6" aria-hidden="true" />

                {/* Quote Text */}
                <blockquote className="text-lg md:text-xl lg:text-2xl text-foreground mb-8 leading-relaxed italic">
                  <p>"{currentTestimonial.quote}"</p>
                </blockquote>

                {/* Author Info */}
                <footer className="flex flex-col items-center gap-3">
                  {currentTestimonial.image && (
                    <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-primary/20">
                      <Image
                        src={currentTestimonial.image}
                        alt={`Portrait of ${currentTestimonial.name}`}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>
                  )}
                  <div>
                    <cite className="font-semibold text-foreground not-italic text-base">
                      {currentTestimonial.name}
                    </cite>
                    <p className="text-base text-muted-foreground">
                      {currentTestimonial.classType}
                    </p>
                  </div>
                </footer>
              </div>
            </CardContent>
          </Card>

          {/* Dot Indicators */}
          {testimonials.length > 1 && (
            <div
              className="flex justify-center gap-2 mt-6"
              role="tablist"
              aria-label="Testimonial navigation"
            >
              {testimonials.map((testimonial, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={cn(
                    "w-3 h-3 rounded-full transition-all duration-300 min-w-[44px] min-h-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    index === currentIndex
                      ? "bg-transparent"
                      : "bg-transparent hover:bg-muted"
                  )}
                  role="tab"
                  aria-selected={index === currentIndex}
                  aria-label={`Go to testimonial ${index + 1} from ${testimonial.name}`}
                  disabled={isAnimating}
                >
                  <span
                    className={cn(
                      "block rounded-full transition-all duration-300",
                      index === currentIndex
                        ? "bg-primary w-6 h-2.5"
                        : "bg-muted-foreground/30 w-2.5 h-2.5"
                    )}
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
