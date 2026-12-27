import { useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Current page and page count (both 1-based), and the page setter. */
interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

/**
 * Numeric pager for long lists, hidden for a single page. Collapses middle pages with an ellipsis once the
 * total exceeds seven, so the control stays compact on lists of thousands of entries.
 * @param props current page, page count and the setter each button calls
 */
export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  const pages = useMemo(() => buildPageList(page, totalPages), [page, totalPages]);
  if (totalPages <= 1) return null;
  return (
    <nav
      className="flex items-center justify-center gap-1 flex-wrap pt-2"
      aria-label="Pagine"
    >
      <Button
        variant="outline"
        size="icon"
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page <= 1}
        aria-label="Pagina precedente"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      {pages.map((p, i) =>
        p === "…" ? (
          <span
            key={`ellipsis-${i}`}
            className="px-2 text-sm text-muted-foreground"
            aria-hidden
          >
            …
          </span>
        ) : (
          <Button
            key={p}
            variant={p === page ? "default" : "outline"}
            size="sm"
            className="min-w-9 px-3"
            onClick={() => onChange(p)}
            aria-current={p === page ? "page" : undefined}
          >
            {p}
          </Button>
        ),
      )}
      <Button
        variant="outline"
        size="icon"
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        disabled={page >= totalPages}
        aria-label="Pagina successiva"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </nav>
  );
}

/**
 * Return the buttons of a pager: every page up to seven pages, else the first, last, current and its
 * neighbours, with "…" for each run of two or more pages left out.
 * @param page current page, 1-based
 * @param total page count
 */
function buildPageList(page: number, total: number): Array<number | "…"> {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const out: Array<number | "…"> = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(total - 1, page + 1);
  // Ellipsis stands for two pages or more: a gap of one shows that page instead.
  if (start === 3) out.push(2);
  else if (start > 3) out.push("…");
  for (let i = start; i <= end; i++) out.push(i);
  if (end === total - 2) out.push(total - 1);
  else if (end < total - 2) out.push("…");
  out.push(total);
  return out;
}
