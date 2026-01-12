"use client";

import * as React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { HeroContent } from "@/types/content";
import { analyticsEvents } from "@/components/analytics";

interface HeroProps extends HeroContent {
  className?: string;
}

export function Hero({
  headline,
  tagline,
  ctaText,
  ctaHref,
  backgroundImage,
  className,
}: HeroProps) {
  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Track CTA click
    analyticsEvents.ctaClick(ctaText, 'hero');
    
    // Handle anchor links with smooth scroll
    if (ctaHref.startsWith("#")) {
      e.preventDefault();
      const targetId = ctaHref.substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        // Set focus to the target element for accessibility
        targetElement.focus({ preventScroll: true });
      }
    }
  };

  return (
    <section
      id="hero"
      className={cn(
        "relative min-h-screen w-full flex items-end justify-start",
        className
      )}
      aria-label="Welcome section"
      role="banner"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage}
          alt="" // Decorative image, content is conveyed through text
          fill
          priority
          className="object-cover"
          sizes="100vw"
          aria-hidden="true"
        />
        {/* Gradient overlay for text readability - WCAG AA compliant */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"
          aria-hidden="true"
        />
      </div>

      {/* Content positioned at left-bottom */}
      <div className="relative z-10 w-full max-w-4xl p-8 pb-16 md:p-12 md:pb-24 lg:p-16 lg:pb-32">
        <div className="space-y-4 md:space-y-6">
          {/* Headline - minimum 16px equivalent */}
          <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl xl:text-6xl drop-shadow-lg">
            {headline}
          </h1>

          {/* Tagline - minimum 16px equivalent */}
          <p className="text-lg text-white md:text-xl lg:text-2xl max-w-2xl drop-shadow-md">
            {tagline}
          </p>

          {/* CTA Button - meets touch target size requirements */}
          <div className="pt-2 md:pt-4">
            <Button
              asChild
              size="lg"
              className="text-base md:text-lg px-6 py-3 md:px-8 md:py-4 h-auto min-h-[44px] bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <a href={ctaHref} onClick={handleCtaClick}>
                {ctaText}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
