import { Link } from "@tanstack/react-router";
import { Search, Repeat, Sparkles, Truck, Menu, X } from "lucide-react";
import { categories } from "@/lib/data";
import { CartDrawer } from "./CartDrawer";
import { ProfileMenu } from "./ProfileMenu";
import { useState } from "react";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 md:gap-6 md:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <img src="/assets/logo-removebg-preview.png" alt="Ahì Tché" className="h-8 w-auto" />
        </Link>

        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Rechercher…"
            className="h-10 w-full rounded-full border border-border bg-card pl-11 pr-4 text-sm outline-none focus:border-accent md:h-11"
          />
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link to="/vendeur/inscription" className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-secondary transition-colors">
            <Repeat className="h-4 w-4" /> Vendre
          </Link>
          <Link to="/suivi" className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-secondary transition-colors">
            <Truck className="h-4 w-4" /> Suivi
          </Link>
          <a className="text-sm font-medium hover:text-accent" href="#aide">Aide&nbsp;?</a>
          <a className="text-sm font-medium hover:text-accent" href="#pro">Entreprise</a>
        </div>

        <ProfileMenu />
        <CartDrawer />

        <button
          className="ml-1 grid h-9 w-9 place-items-center rounded-full border border-border md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Menu"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <div className="border-t border-border bg-background px-4 pb-4 md:hidden">
          <div className="flex flex-col gap-1 pt-3">
            <Link to="/vendeur/inscription" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-secondary">
              <Repeat className="h-4 w-4" /> Vendre
            </Link>
            <Link to="/suivi" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-secondary">
              <Truck className="h-4 w-4" /> Suivi
            </Link>
            <a href="#aide" onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-secondary">Besoin d'aide ?</a>
            <a href="#pro" onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-secondary">Entreprise</a>
          </div>
          <div className="mt-3 flex flex-wrap gap-2 border-t border-border pt-3">
            {categories.map((c, i) => (
              <Link
                key={c.slug}
                to="/categorie/$slug"
                params={{ slug: c.slug }}
                onClick={() => setMenuOpen(false)}
                className={`rounded-full border px-3 py-1 text-xs font-medium ${
                  i === 0 ? "border-destructive text-destructive" : "border-border text-foreground/80"
                }`}
              >
                {c.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Nav desktop */}
      <nav className="mx-auto hidden max-w-7xl items-center gap-7 overflow-x-auto px-6 pb-3 text-sm md:flex">
        {categories.map((c, i) => (
          <Link
            key={c.slug}
            to="/categorie/$slug"
            params={{ slug: c.slug }}
            className={`shrink-0 hover:text-accent ${i === 0 ? "flex items-center gap-1 text-destructive font-medium" : "text-foreground/80"}`}
          >
            {c.icon && <Sparkles className="h-3.5 w-3.5" />} {c.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
