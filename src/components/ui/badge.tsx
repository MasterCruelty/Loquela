import * as React from "react";
import { cn } from "@/lib/browser/className";

/** Colour of a badge: neutral and muted for categories, positive and caution for a status. */
type BadgeTone = "neutral" | "muted" | "positive" | "caution";

/** Padding and type size step of a badge. */
type BadgeSize = "sm" | "md";

/** Border, fill and text colour per tone. */
const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: "border-border bg-secondary text-secondary-foreground",
  muted: "border-transparent bg-muted text-muted-foreground",
  positive: "border-success/30 bg-success/10 text-success",
  caution: "border-warning/30 bg-warning/10 text-warning",
};

/** Padding and type size per size step. */
const SIZE_CLASSES: Record<BadgeSize, string> = {
  sm: "px-1.5 py-px text-[0.625rem]",
  md: "px-2 py-0.5 text-xs",
};

/** Native div attributes plus tone and size. */
type BadgeProps = React.HTMLAttributes<HTMLDivElement> & {
  tone?: BadgeTone;
  size?: BadgeSize;
};

/**
 * Short inline status or category label coloured by `tone`.
 * @param props Native div attributes plus `tone` (default `neutral`) and `size` (default `md`).
 */
function Badge({ tone = "neutral", size = "md", className, ...rest }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-md border font-medium leading-tight",
        TONE_CLASSES[tone],
        SIZE_CLASSES[size],
        className,
      )}
      {...rest}
    />
  );
}

export { Badge };
