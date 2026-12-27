import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/browser/className";

/** Colour scheme of a button: filled (default, destructive), or quiet (outline, secondary, ghost). */
type ButtonVariant =
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost";

/** Height step of a button, `icon` for a square holding one icon. */
type ButtonSize = "default" | "sm" | "icon";

/** Colour per variant: filled variants lighten on hover and darken while pressed, quiet ones gain a muted fill. */
const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  default: "bg-primary text-primary-foreground hover:brightness-110 active:brightness-95",
  destructive: "bg-destructive text-destructive-foreground hover:brightness-110 active:brightness-95",
  secondary: "bg-secondary text-secondary-foreground hover:bg-muted active:bg-muted/70",
  outline: "border-border bg-transparent text-foreground hover:bg-muted active:bg-muted/70",
  ghost: "bg-transparent text-foreground hover:bg-muted active:bg-muted/70",
};

/** Height, padding and corner per size: the two small sizes take the tighter corner. */
const SIZE_CLASSES: Record<ButtonSize, string> = {
  default: "h-10 px-4 rounded-lg",
  sm: "h-9 px-3 rounded-md text-[0.8125rem]",
  icon: "size-10 rounded-md",
};

/** Shared layout, type, border, motion, focus and disabled styling of every button. */
const BUTTON_BASE = [
  "inline-flex items-center justify-center shrink-0 whitespace-nowrap select-none",
  "text-sm font-medium border border-transparent",
  "transition-[background-color,border-color,color,filter] duration-150 motion-reduce:transition-none",
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background",
  "disabled:cursor-not-allowed disabled:opacity-40",
].join(" ");

/** Native button attributes plus the look and the rendering switch. */
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Render the single child element instead of a button, passing styling and props onto it. */
  asChild?: boolean;
}

/**
 * Clickable control styled by `variant` and `size`, rendered as a native button or, with `asChild`, as its child.
 * @param props Native button attributes plus `variant`, `size` and `asChild`.
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "default", size = "default", asChild = false, className, ...rest }, ref) => {
    const Element = asChild ? Slot : "button";
    return (
      <Element
        ref={ref}
        className={cn(BUTTON_BASE, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className)}
        {...rest}
      />
    );
  },
);
Button.displayName = "Button";

export { Button };
