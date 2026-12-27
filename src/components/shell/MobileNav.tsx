import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { BRAND_NAME, BrandLockup, BrandMark } from "@/components/shell/BrandMark";
import { NavList } from "@/components/shell/NavList";
import { homePath } from "@/lib/routes";
import { useLang } from "@/languages/useLang";
import { useFocusTrap } from "./useFocusTrap";

/**
 * Navigation below `md`, where the sidebar is hidden: a brand bar whose menu button opens a left drawer, closed by
 * Escape, a scrim click or a route change. Tab stays inside the open drawer and focus returns to the menu button.
 */
export function MobileNav() {
  const { code } = useLang();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useFocusTrap(isOpen, { panelRef, initialFocusRef: closeRef, returnFocusRef: openerRef, onEscape: close });

  return (
    <div className="md:hidden">
      <button
        ref={openerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Apri il menu"
        aria-expanded={isOpen}
        className="-ml-1 flex items-center gap-2.5 rounded-md p-1 pr-2 text-left transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Menu className="h-5 w-5 text-muted-foreground" />
        <BrandMark size={26} />
        <span className="font-display text-base font-bold tracking-tight">{BRAND_NAME}</span>
      </button>

      {isOpen ? (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true">
          <button
            type="button"
            aria-label="Chiudi il menu"
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm animate-in fade-in"
          />
          <div ref={panelRef} className="absolute inset-y-0 left-0 flex w-72 max-w-[82%] flex-col border-r bg-card shadow-xl animate-in slide-in-from-left duration-200">
            <div className="flex h-16 items-center justify-between border-b pl-4 pr-2">
              <Link
                to={homePath(code)}
                replace={location.pathname === homePath(code)}
                onClick={() => setIsOpen(false)}
                aria-label={BRAND_NAME}
              >
                <BrandLockup />
              </Link>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Chiudi il menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <NavList onNavigate={() => setIsOpen(false)} />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
