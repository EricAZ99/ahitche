import { Link } from "@tanstack/react-router";
import { Search, Repeat, Sparkles, Truck } from "lucide-react";
import { categories } from "@/lib/data";
import { CartDrawer } from "./CartDrawer";
import { ProfileMenu } from "./ProfileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-6 py-3">
        <Link to="/" className="flex items-center gap-2">
          <img 
            src="/assets/logo-removebg-preview.png" 
            alt="Ahì Tché" 
            className="h-8 w-auto"
          />
        </Link>
        <div className="relative flex-1 max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Rechercher un produit béninois…"
            className="h-11 w-full rounded-full border border-border bg-card pl-11 pr-4 text-sm outline-none focus:border-accent"
          />
        </div>
        <Link 
          to="/vendeur/inscription"
          className="hidden md:inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-secondary transition-colors"
        >
          <Repeat className="h-4 w-4" /> Vendre
        </Link>
        <Link 
          to="/suivi"
          className="hidden md:inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-secondary transition-colors"
        >
          <Truck className="h-4 w-4" /> Suivi
        </Link>
        <a className="hidden md:inline text-sm font-medium hover:text-accent" href="#aide">Besoin d'aide&nbsp;?</a>
        <a className="hidden md:inline text-sm font-medium hover:text-accent" href="#pro">Entreprise</a>
        <ProfileMenu />
        <CartDrawer />
      </div>
      <nav className="mx-auto hidden max-w-7xl items-center gap-7 px-6 pb-3 text-sm md:flex">
        {categories.map((c, i) => (
          <Link
            key={c.slug}
            to="/categorie/$slug"
            params={{ slug: c.slug }}
            className={`hover:text-accent ${i === 0 ? "flex items-center gap-1 text-destructive font-medium" : "text-foreground/80"}`}
          >
            {c.icon && <Sparkles className="h-3.5 w-3.5" />} {c.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
