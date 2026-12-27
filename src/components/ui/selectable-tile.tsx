import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/browser/className";

/** Native button attributes, with `title` taken over as the tile's heading. */
interface SelectableTileProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  selected?: boolean;
  title: React.ReactNode;
  /** Smaller line under the title. */
  description?: React.ReactNode;
  /** Padding step: `compact` for dense pickers. */
  density?: "compact" | "comfortable";
}

/**
 * Radio-style tile: a bordered rectangle that gains an accent ring and a check mark when `selected`, and dims
 * when `disabled`. It is a native button, so keyboard
 * access and the focus ring need nothing extra, and it reports `selected` as aria-pressed.
 * @param props tile content and state, plus native button attributes
 */
export const SelectableTile = React.forwardRef<
  HTMLButtonElement,
  SelectableTileProps
>(function SelectableTile(
  {
    selected = false,
    disabled,
    title,
    description,
    density = "comfortable",
    className,
    type = "button",
    children,
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={selected}
      disabled={disabled}
      className={cn(
        "group relative w-full text-left rounded-lg border transition-colors",
        density === "compact" ? "p-2.5" : "p-3",
        selected
          ? "border-primary bg-primary/5 shadow-[inset_0_0_0_1px_hsl(var(--primary)/0.3)]"
          : "border-border hover:bg-muted/50",
        disabled && "opacity-60 cursor-not-allowed",
        className,
      )}
      {...rest}
    >
      <div className="flex items-start gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="font-medium truncate">{title}</div>
            {selected ? (
              <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden />
            ) : null}
          </div>
          {description ? (
            <div className="text-xs text-muted-foreground mt-1">
              {description}
            </div>
          ) : null}
          {children ? <div className="mt-2">{children}</div> : null}
        </div>
      </div>
    </button>
  );
});
