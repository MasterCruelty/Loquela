import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/browser/className";

/**
 * Text field with a leading search icon, reporting each change as a string.
 * @param props current value, change handler, placeholder, accessible label and wrapper classes
 */
export function SearchBox({
  value,
  onChange,
  placeholder,
  label,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  /** Accessible name of the field. Defaults to the placeholder. */
  label?: string;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <Input
        className="pl-8"
        placeholder={placeholder}
        aria-label={label ?? placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
