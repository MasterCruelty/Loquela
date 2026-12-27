import * as React from "react";
import * as RadixDialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/browser/className";

/** Controlled dialog root: pass `open` and `onOpenChange`. */
const Dialog = RadixDialog.Root;

/** Dimmed full-screen backdrop, fading in and out unless motion is reduced. */
const BACKDROP_CLASSES =
  "fixed inset-0 z-50 bg-black/60 " +
  "motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0 " +
  "motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0";

/** Centred panel, fading and zooming in and out unless motion is reduced. */
const PANEL_CLASSES =
  "fixed left-1/2 top-1/2 z-50 grid w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 " +
  "rounded-lg border border-border bg-popover p-6 text-popover-foreground focus:outline-none " +
  "motion-safe:duration-150 " +
  "motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0 motion-safe:data-[state=open]:zoom-in-95 " +
  "motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=closed]:zoom-out-95";

/** Close button in the panel's top right corner. */
const DISMISS_CLASSES =
  "absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground " +
  "ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground active:bg-accent/70 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

/** Radix content props plus the switch for the built-in close button. */
interface DialogContentProps extends React.ComponentPropsWithoutRef<typeof RadixDialog.Content> {
  /** Omit the built-in close button when the content supplies its own way out. */
  hideClose?: boolean;
}

/**
 * Centred modal panel over a dimmed backdrop, portalled to the body. Radix traps focus and closes it on Escape.
 * @param props Radix content props plus `hideClose`.
 */
const DialogContent = React.forwardRef<
  React.ElementRef<typeof RadixDialog.Content>,
  DialogContentProps
>(({ className, children, hideClose = false, ...rest }, ref) => (
  <RadixDialog.Portal>
    <RadixDialog.Overlay className={BACKDROP_CLASSES} />
    <RadixDialog.Content ref={ref} className={cn(PANEL_CLASSES, className)} {...rest}>
      {children}
      {!hideClose && (
        <RadixDialog.Close aria-label="Chiudi" className={DISMISS_CLASSES}>
          <X className="h-4 w-4" aria-hidden="true" />
        </RadixDialog.Close>
      )}
    </RadixDialog.Content>
  </RadixDialog.Portal>
));
DialogContent.displayName = "DialogContent";

/** Accessible name of the dialog, also usable as its visible heading. */
const DialogTitle = React.forwardRef<
  React.ElementRef<typeof RadixDialog.Title>,
  React.ComponentPropsWithoutRef<typeof RadixDialog.Title>
>(({ className, ...rest }, ref) => (
  <RadixDialog.Title
    ref={ref}
    className={cn("text-lg font-semibold leading-tight tracking-tight", className)}
    {...rest}
  />
));
DialogTitle.displayName = "DialogTitle";

export { Dialog, DialogContent, DialogTitle };
