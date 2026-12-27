import { Link, useLocation } from "react-router-dom";
import { BRAND_NAME, BrandLockup } from "@/components/shell/BrandMark";
import { NavList } from "@/components/shell/NavList";
import { homePath } from "@/lib/routes";
import { useLang } from "@/languages/useLang";

/** Desktop navigation column from `md` up: brand link home, the grouped page links and the shortcuts. */
export function Sidebar() {
  const { code } = useLang();
  const { pathname } = useLocation();
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r bg-card md:flex">
      <div className="flex h-16 items-center border-b px-4">
        <Link
          to={homePath(code)}
          replace={pathname === homePath(code)}
          className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          aria-label={BRAND_NAME}
        >
          <BrandLockup />
        </Link>
      </div>
      <NavList />
      <div className="px-4 py-3 text-[11px] leading-relaxed text-muted-foreground">
        Seleziona una parola su qualsiasi pagina per ascoltarla o cercarla nel dizionario.
      </div>
    </aside>
  );
}
