"use client";

import { Clock, MapPin, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ScheduleItem } from "@/types/content";

interface ScheduleSectionProps {
  scheduleItems: ScheduleItem[];
  className?: string;
}

// Group schedule items by day of week
function groupByDay(items: ScheduleItem[]): Record<string, ScheduleItem[]> {
  return items.reduce(
    (acc, item) => {
      const day = item.dayOfWeek;
      if (!acc[day]) {
        acc[day] = [];
      }
      acc[day].push(item);
      return acc;
    },
    {} as Record<string, ScheduleItem[]>
  );
}

// Order days of the week
const dayOrder = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function sortDays(days: string[]): string[] {
  return days.sort((a, b) => {
    const indexA = dayOrder.indexOf(a);
    const indexB = dayOrder.indexOf(b);
    // If day not found in order, put it at the end
    if (indexA === -1) return 1;
    if (indexB === -1) return -1;
    return indexA - indexB;
  });
}

export function ScheduleSection({
  scheduleItems,
  className,
}: ScheduleSectionProps) {
  const groupedSchedule = groupByDay(scheduleItems);
  const sortedDays = sortDays(Object.keys(groupedSchedule));

  if (scheduleItems.length === 0) {
    return null;
  }

  return (
    <section
      id="schedule"
      className={cn("py-16 md:py-24 bg-muted/30", className)}
      aria-labelledby="schedule-heading"
      tabIndex={-1}
    >
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2
            id="schedule-heading"
            className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl mb-4"
          >
            Class Schedule
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find the perfect class time that fits your schedule. All levels
            welcome!
          </p>
        </div>

        {/* Schedule Grid - Grouped by Day */}
        <div className="grid gap-6 md:gap-8" role="list" aria-label="Weekly class schedule">
          {sortedDays.map((day) => (
            <div key={day} className="space-y-4" role="listitem">
              {/* Day Header */}
              <h3 className="text-xl font-semibold text-foreground border-b border-border pb-2">
                {day}
              </h3>

              {/* Classes for this day */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {groupedSchedule[day].map((item) => (
                  <ScheduleCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface ScheduleCardProps {
  item: ScheduleItem;
}

function ScheduleCard({ item }: ScheduleCardProps) {
  return (
    <Card
      className={cn(
        "transition-all duration-200 hover:shadow-md",
        item.classType === "senior" && "border-l-4 border-l-primary"
      )}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg font-semibold">
            {item.className}
          </CardTitle>
          {item.classType === "senior" && (
            <span 
              className="inline-flex items-center gap-1 px-2 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full whitespace-nowrap"
              role="status"
              aria-label="Senior-friendly class"
            >
              <Users className="h-3 w-3" aria-hidden="true" />
              Senior Friendly
            </span>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        {/* Time */}
        <div className="flex items-center gap-2 text-base text-muted-foreground">
          <Clock className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
          <span aria-label={`Time: ${item.time}`}>{item.time}</span>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 text-base text-muted-foreground">
          <MapPin className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
          <span aria-label={`Location: ${item.location}`}>{item.location}</span>
        </div>
      </CardContent>
    </Card>
  );
}
