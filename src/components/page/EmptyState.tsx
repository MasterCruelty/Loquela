import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/browser/className";

/** Optional icon, title, message, action and extra content, each shown only when given. */
interface EmptyStateProps {
  icon?: React.ReactNode;
  title?: React.ReactNode;
  message?: React.ReactNode;
  action?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

/**
 * Placeholder card for a page or list with nothing to show, so every page shares one padding and type style.
 */
export function EmptyState({
  icon,
  title,
  message,
  action,
  children,
  className,
}: EmptyStateProps) {
  const body = (
    <div
      className={cn(
        "flex flex-col items-center text-center gap-2 py-6 px-4",
        className,
      )}
    >
      {icon ? <div className="text-muted-foreground">{icon}</div> : null}
      {title ? (
        <div className="text-base font-semibold">{title}</div>
      ) : null}
      {message ? (
        <div className="text-sm text-muted-foreground max-w-md">{message}</div>
      ) : null}
      {children}
      {action ? <div className="pt-2">{action}</div> : null}
    </div>
  );
  return (
    <Card>
      <CardContent className="p-0">{body}</CardContent>
    </Card>
  );
}
