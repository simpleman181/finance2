"use client";

import { Clock } from "lucide-react";

interface LastUpdatedProps {
  date: string;
  className?: string;
}

export function LastUpdated({ date, className = "" }: LastUpdatedProps) {
  return (
    <div className={`flex items-center gap-2 text-sm text-muted-foreground ${className}`}>
      <Clock className="h-4 w-4" />
      <span>Last updated: {date}</span>
    </div>
  );
}

// Helper to format dates consistently
export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: undefined,
  });
}

// Predefined dates for major updates
export const lastUpdatedDates = {
  termInsurance: "January 2025",
  healthInsurance: "January 2025",
  tax: "January 2025",
  investing: "January 2025",
  taxSlabs: "January 2025", // FY 2024-25
  oldVsNewRegime: "January 2025",
  section80c: "January 2025",
  section80d: "January 2025",
};
