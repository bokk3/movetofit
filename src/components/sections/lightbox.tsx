"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { GalleryImage } from "@/types/content";

interface LightboxProps {
  images: GalleryImage[];
  selectedIndex: number | null;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export function Lightbox({
  images,
  selectedIndex,
  onClose,
  onPrevious,
  onNext,
}: LightboxProps) {
  const isOpen = selectedIndex !== null;
  const currentImage = selectedIndex !== null ? images[selectedIndex] : null;
  const hasPrevious = selectedIndex !== null && selectedIndex > 0;
  const hasNext = selectedIndex !== null && selectedIndex < images.length - 1;

  // Handle keyboard navigation
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case "ArrowLeft":
          if (hasPrevious) onPrevious();
          break;
        case "ArrowRight":
          if (hasNext) onNext();
          break;
        case "Escape":
          onClose();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, hasPrevious, hasNext, onPrevious, onNext, onClose]);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-[95vw] max-h-[95vh] w-auto h-auto p-0 bg-black/95 border-none"
        showCloseButton={false}
        aria-describedby="lightbox-description"
      >
        {/* Accessible title */}
        <DialogTitle className="sr-only">
          {currentImage?.alt || "Gallery image viewer"}
        </DialogTitle>
        <DialogDescription id="lightbox-description" className="sr-only">
          Viewing image {selectedIndex !== null ? selectedIndex + 1 : 0} of {images.length}.
          {currentImage?.alt ? ` ${currentImage.alt}.` : ""}
          Use left and right arrow keys to navigate between images, or press Escape to close.
        </DialogDescription>

        {/* Close button - meets touch target size */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute top-4 right-4 z-50 text-white hover:bg-white/20 rounded-full min-w-[44px] min-h-[44px] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          aria-label="Close lightbox"
        >
          <X className="h-6 w-6" aria-hidden="true" />
        </Button>

        {/* Previous button - meets touch target size */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onPrevious}
          disabled={!hasPrevious}
          className={cn(
            "absolute left-4 top-1/2 -translate-y-1/2 z-50 text-white hover:bg-white/20 rounded-full min-w-[44px] min-h-[44px] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black",
            !hasPrevious && "opacity-30 cursor-not-allowed"
          )}
          aria-label="Previous image"
        >
          <ChevronLeft className="h-8 w-8" aria-hidden="true" />
        </Button>

        {/* Next button - meets touch target size */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onNext}
          disabled={!hasNext}
          className={cn(
            "absolute right-4 top-1/2 -translate-y-1/2 z-50 text-white hover:bg-white/20 rounded-full min-w-[44px] min-h-[44px] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black",
            !hasNext && "opacity-30 cursor-not-allowed"
          )}
          aria-label="Next image"
        >
          <ChevronRight className="h-8 w-8" aria-hidden="true" />
        </Button>

        {/* Image container */}
        {currentImage && (
          <div className="relative w-[90vw] h-[85vh] flex items-center justify-center">
            <Image
              src={currentImage.src}
              alt={currentImage.alt || `Gallery image ${selectedIndex !== null ? selectedIndex + 1 : 1}`}
              fill
              sizes="90vw"
              className="object-contain"
              priority
            />
          </div>
        )}

        {/* Image counter - accessible */}
        <div 
          className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80 text-base"
          aria-live="polite"
          aria-atomic="true"
        >
          {selectedIndex !== null ? selectedIndex + 1 : 0} / {images.length}
        </div>
      </DialogContent>
    </Dialog>
  );
}
