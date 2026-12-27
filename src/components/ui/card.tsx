import * as React from "react";
import { cn } from "@/lib/browser/className";

/** Native div attributes every card part forwards. */
type DivProps = React.HTMLAttributes<HTMLDivElement>;

/** Bordered content surface on the card background. */
const Card = React.forwardRef<HTMLDivElement, DivProps>(({ className, ...rest }, ref) => (
  <div
    ref={ref}
    className={cn("bg-card text-card-foreground border border-border rounded-lg", className)}
    {...rest}
  />
));
Card.displayName = "Card";

/** Top band of a card holding its title, padded on every side. */
const CardHeader = React.forwardRef<HTMLDivElement, DivProps>(({ className, ...rest }, ref) => (
  <div ref={ref} className={cn("flex flex-col gap-1.5 px-6 pb-4 pt-6", className)} {...rest} />
));
CardHeader.displayName = "CardHeader";

/** Heading text of a card, set in the semibold heading weight. */
const CardTitle = React.forwardRef<HTMLDivElement, DivProps>(({ className, ...rest }, ref) => (
  <div
    ref={ref}
    className={cn("text-lg font-semibold leading-tight tracking-tight", className)}
    {...rest}
  />
));
CardTitle.displayName = "CardTitle";

/** Body of a card: side and bottom padding only, since it sits under a header. */
const CardContent = React.forwardRef<HTMLDivElement, DivProps>(({ className, ...rest }, ref) => (
  <div ref={ref} className={cn("px-6 pb-6", className)} {...rest} />
));
CardContent.displayName = "CardContent";

export { Card, CardHeader, CardTitle, CardContent };
