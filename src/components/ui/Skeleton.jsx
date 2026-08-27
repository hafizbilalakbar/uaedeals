import React from "react";
import { cn } from "../../lib/utils";

export default function Skeleton({ className = "" }) {
  return <div className={cn("animate-shimmer rounded-2xl bg-ink/5", className)} />;
}