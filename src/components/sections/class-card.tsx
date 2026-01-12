"use client";

import * as React from "react";
import { ChevronDown, Heart, Users } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ClassOffering } from "@/types/content";
import { analyticsEvents } from "@/components/analytics";

interface ClassCardProps extends ClassOffering {
  className?: string;
}

export function ClassCard({
  name,
  description,
  targetAudience,
  benefits,
  isSeniorFriendly,
  className,
}: ClassCardProps) {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const contentId = React.useId();

  const toggleExpanded = () => {
    const newState = !isExpanded;
    setIsExpanded(newState);
    // Track class card expansion
    if (newState) {
      analyticsEvents.classCardExpand(name);
    }
  };

  return (
    <Card
      className={cn(
        "transition-all duration-300 hover:shadow-lg",
        isSeniorFriendly && "border-primary/50 bg-primary/5",
        className
      )}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <CardTitle className="text-xl">{name}</CardTitle>
            <CardDescription className="flex items-center gap-2 text-base">
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>{targetAudience}</span>
            </CardDescription>
          </div>
          {isSeniorFriendly && (
            <div
              className="flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
              role="status"
              aria-label="This class is senior-friendly"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              <span>Senior Friendly</span>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-muted-foreground text-base">{description}</p>

        {/* Expandable benefits section */}
        <div
          id={contentId}
          className={cn(
            "overflow-hidden transition-all duration-300",
            isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          )}
          aria-hidden={!isExpanded}
        >
          <div className="pt-4 border-t">
            <h4 className="font-semibold mb-2 text-base">Benefits:</h4>
            <ul className="space-y-2" role="list">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-muted-foreground text-base">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Expand/Collapse button - meets touch target size */}
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-center gap-2 text-muted-foreground hover:text-foreground min-h-[44px] text-base"
          onClick={toggleExpanded}
          aria-expanded={isExpanded}
          aria-controls={contentId}
          aria-label={isExpanded ? `Show less details about ${name}` : `Show more details about ${name}`}
        >
          <span>{isExpanded ? "Show less" : "Show more"}</span>
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform duration-300",
              isExpanded && "rotate-180"
            )}
            aria-hidden="true"
          />
        </Button>
      </CardContent>
    </Card>
  );
}
