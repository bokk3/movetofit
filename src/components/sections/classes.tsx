"use client";

import { ClassCard } from "./class-card";
import { cn } from "@/lib/utils";
import type { ClassOffering } from "@/types/content";

interface ClassesSectionProps {
  classes: ClassOffering[];
  className?: string;
}

export function ClassesSection({ classes, className }: ClassesSectionProps) {
  return (
    <section
      id="classes"
      className={cn("py-16 md:py-24 bg-background", className)}
      aria-labelledby="classes-heading"
      tabIndex={-1}
    >
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2
            id="classes-heading"
            className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl mb-4"
          >
            Our Classes
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the perfect class for your fitness journey. From energetic
            dance sessions to gentle movement for all abilities.
          </p>
        </div>

        {/* Class Cards Grid */}
        <div 
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          role="list"
          aria-label="Available classes"
        >
          {classes.map((classOffering) => (
            <div key={classOffering.id} role="listitem">
              <ClassCard {...classOffering} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
