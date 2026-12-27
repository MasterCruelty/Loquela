import { cn } from "@/lib/browser/className";

/**
 * Levels offered, the selection and its setter.
 * @template L level identifier, such as "N5"
 */
interface LevelFilterProps<L extends string> {
  levels: readonly L[];
  /** Selected levels, [] meaning every level. */
  value: L[];
  onChange: (levels: L[]) => void;
  /** Toggle one level in the selection. */
  toggle: (levels: L[], level: L) => L[];
  label: string;
  className?: string;
}

/**
 * Multi-select CEFR level picker: "All" clears the selection, each level
 * toggles on and off, and any combination can be active at once.
 */
export function LevelFilter<L extends string>({
  levels,
  value,
  onChange,
  toggle,
  label,
  className,
}: LevelFilterProps<L>) {
  const chip = (active: boolean) =>
    cn(
      "rounded-md px-3 py-1 text-xs sm:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      active
        ? "bg-primary text-primary-foreground"
        : "text-muted-foreground hover:bg-background hover:text-foreground",
    );
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("inline-flex flex-wrap gap-0.5 rounded-lg bg-muted p-1", className)}
    >
      <button
        type="button"
        aria-pressed={value.length === 0}
        onClick={() => onChange([])}
        className={chip(value.length === 0)}
      >
        Tutti
      </button>
      {levels.map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={value.includes(l)}
          onClick={() => onChange(toggle(value, l))}
          className={chip(value.includes(l))}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
