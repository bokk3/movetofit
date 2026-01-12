"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import type { AboutContent } from "@/types/content";

interface AboutProps extends AboutContent {
  className?: string;
}

export function About({
  instructorName,
  photo,
  introduction,
  qualifications,
  philosophy,
  className,
}: AboutProps) {
  return (
    <section
      id="about"
      className={cn(
        "py-16 md:py-24 bg-background",
        className
      )}
      aria-labelledby="about-heading"
      tabIndex={-1}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Instructor Photo */}
          <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none overflow-hidden rounded-2xl shadow-xl">
            <Image
              src={photo}
              alt={`Portrait of ${instructorName}, dance and movement instructor`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          {/* Content */}
          <div className="space-y-8">
            {/* Heading and Introduction */}
            <div className="space-y-4">
              <h2
                id="about-heading"
                className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl text-foreground"
              >
                Meet {instructorName}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {introduction}
              </p>
            </div>

            {/* Qualifications */}
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold mb-4 text-foreground">
                  Qualifications & Experience
                </h3>
                <ul className="space-y-3" role="list" aria-label="Qualifications and experience">
                  {qualifications.map((qualification, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-muted-foreground text-base"
                    >
                      <CheckCircle
                        className="h-5 w-5 text-primary mt-0.5 flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span>{qualification}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Teaching Philosophy */}
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-foreground">
                Teaching Philosophy
              </h3>
              <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground text-lg">
                <p>"{philosophy}"</p>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
