import * as React from "react";
import { cn } from "@/lib/browser/className";

/**
 * Full-width single-line text field with the app's border, focus ring and disabled look.
 * @param props Native input attributes, forwarded unchanged.
 */
const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type = "text", ...rest }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        "block w-full min-w-0 h-10 px-3 rounded-md border border-input bg-background text-sm text-foreground",
        "placeholder:text-muted-foreground/80 outline-none",
        "transition-[border-color,box-shadow] duration-150 motion-reduce:transition-none",
        "hover:border-foreground/30 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40",
        "disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60",
        className,
      )}
      {...rest}
    />
  ),
);
Input.displayName = "Input";

export { Input };
