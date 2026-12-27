import * as React from "react";
import { cn } from "@/lib/browser/className";

/** Title, and the optional kicker, subtitle, icon and actions shown around it. */
interface PageHeaderProps {
  title: React.ReactNode;
  kicker?: React.ReactNode;
  subtitle?: React.ReactNode;
  icon?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

/**
 * Header at the top of every feature page: kicker, display title with an optional icon, subtitle, and an
 * action slot that moves beside the title from `md` up. One component keeps every page on the same sizes and
 * spacing.
 * @param props title and the optional parts around it
 */
export function PageHeader({
  title,
  kicker,
  subtitle,
  icon,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className="min-w-0">
        {kicker ? <div className="kicker mb-1.5">{kicker}</div> : null}
        <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight inline-flex items-center gap-3">
          {icon ? (
            <span
              className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary ring-1 ring-primary/20"
              aria-hidden
            >
              {icon}
            </span>
          ) : null}
          {/* Extra bottom room: truncate clips overflow, and display-face descenders (g, j) reach below the line box. */}
          <span className="truncate leading-[1.2] pb-[0.15em]">{title}</span>
        </h1>
        {subtitle ? (
          <p className="text-muted-foreground mt-1 text-sm md:text-base">
            {subtitle}
          </p>
        ) : null}
      </div>
      {actions ? (
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {actions}
        </div>
      ) : null}
    </div>
  );
}
