"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { GalleryImage } from "@/types/content";
import { Lightbox } from "./lightbox";
import { analyticsEvents } from "@/components/analytics";

interface GallerySectionProps {
  images: GalleryImage[];
  className?: string;
}

export function GallerySection({ images, className }: GallerySectionProps) {
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null);

  const handleImageClick = (index: number) => {
    setSelectedIndex(index);
    // Track gallery image view
    analyticsEvents.galleryImageView(images[index].id);
  };

  const handleClose = () => {
    setSelectedIndex(null);
  };

  const handlePrevious = () => {
    if (selectedIndex !== null && selectedIndex > 0) {
      setSelectedIndex(selectedIndex - 1);
    }
  };

  const handleNext = () => {
    if (selectedIndex !== null && selectedIndex < images.length - 1) {
      setSelectedIndex(selectedIndex + 1);
    }
  };

  return (
    <section
      id="gallery"
      className={cn("py-16 md:py-24 bg-muted/30", className)}
      aria-labelledby="gallery-heading"
      tabIndex={-1}
    >
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2
            id="gallery-heading"
            className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl mb-4"
          >
            Gallery
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See the energy and joy of our classes in action. From senior-friendly
            sessions to high-energy dance workouts.
          </p>
        </div>

        {/* Gallery Grid */}
        <div 
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          role="list"
          aria-label="Gallery images"
        >
          {images.map((image, index) => (
            <button
              key={image.id}
              onClick={() => handleImageClick(index)}
              className="relative aspect-square overflow-hidden rounded-lg group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-transform hover:scale-[1.02] min-w-[44px] min-h-[44px]"
              aria-label={`View ${image.alt} in lightbox (image ${index + 1} of ${images.length})`}
              role="listitem"
            >
              <Image
                src={image.src}
                alt={image.alt || `Gallery image ${index + 1}`}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div 
                className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" 
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        images={images}
        selectedIndex={selectedIndex}
        onClose={handleClose}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />
    </section>
  );
}
