import { useState } from "react";
import { Plus, Tag, Info } from "lucide-react";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/data";
import { Link } from "@tanstack/react-router";

const tabs = ["Baisse de prix", "Textile Wax", "Artisanat", "Cosmétique", "Agroalimentaire", "Bijoux", "Décoration"];

const products: Product[] = [
  {
    name: "Pagne Wax Premium 6 yards",
    slug: "pagne-wax-premium-6-yards",
    desc: "Coton 100% • Tissé à Cotonou • Motif Akwaba",
    price: 7500,
    was: 9500,
    stock: 23,
    rating: "4,8/5 (220)",
    image: "/assets/pagne.jpg",
    category: "textile",
  },
  {
    name: "Beurre de karité brut 500g",
    slug: "beurre-de-karite-1kg",
    desc: "Pur, non raffiné • Coopérative de Natitingou • Récolte 2026",
    price: 1400,
    was: 1900,
    stock: 142,
    rating: "4,9/5 (679)",
    image: "/assets/beurre_de_karite.jpg",
    category: "cosmetique",
  },
  {
    name: "Statuette Bochio sculptée",
    slug: "statuette-bochio-sculptee",
    desc: "Bois d'iroko • Artisan d'Abomey • Pièce unique",
    price: 20000,
    was: 30000,
    stock: 4,
    rating: "4,7/5 (88)",
    image: "/assets/Statuette_Bochio_sculptée.jpg",
    category: "artisanat",
  },
];

export function Offers() {
  const [active, setActive] = useState(0);
  const { add } = useCart();

  return (
    <section className="bg-surface-soft py-8 sm:py-10 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-4 flex items-center justify-between sm:mb-6">
          <h3 className="text-lg font-semibold">Découvrez nos meilleures offres</h3>
          <a href="#" className="text-sm font-medium text-[color:var(--benin-green)] hover:underline">Voir plus</a>
        </div>
        <div className="rounded-3xl bg-card p-3 sm:p-4 md:p-6">
          <div className="mb-4 flex gap-2 overflow-x-auto pb-2 [mask-image:linear-gradient(to_right,transparent_0,black_12px,black_calc(100%-12px),transparent_100%)] sm:mb-5">
            {tabs.map((t, i) => (
              <button
                key={t}
                onClick={() => setActive(i)}
                className={`shrink-0 rounded-2xl border px-3 py-2 text-xs font-medium transition sm:px-4 sm:py-3 sm:text-sm ${
                  i === active
                    ? "border-foreground bg-[color:var(--benin-yellow)] text-foreground shadow"
                    : "border-border bg-background hover:border-foreground/40"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 3).map((p) => (
              <article key={p.name} className="rounded-2xl border border-border bg-card p-3 transition hover:shadow-md sm:p-4">
                <Link to="/produit/$slug" params={{ slug: p.slug }} className="block">
                  <div className="aspect-square overflow-hidden rounded-xl bg-[color:var(--tile)]/40">
                    <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-[color:var(--benin-green)]/15 px-2 py-1 text-xs font-medium text-[color:var(--benin-green)]">
                    <Tag className="h-3 w-3" /> Baisse de prix
                  </div>
                  <h4 className="mt-1.5 text-sm font-semibold sm:mt-2 sm:text-base">{p.name}</h4>
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{p.desc}</p>
                  <div className="mt-1 text-xs text-muted-foreground">★ ★ ★ ★ ★ {p.rating}</div>
                  <div className="mt-2">
                    <div className="text-base font-bold text-[color:var(--benin-green)] sm:text-lg">{p.price.toLocaleString("fr-FR")}&nbsp;FCFA</div>
                    <div className="text-xs text-muted-foreground line-through">{p.was.toLocaleString("fr-FR")}&nbsp;FCFA</div>
                    <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Info className="h-3 w-3" /> {p.stock} en stock
                    </div>
                  </div>
                </Link>
                <button
                  onClick={(e) => { e.preventDefault(); add(p as Product); }}
                  className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-foreground bg-background py-2 text-xs font-semibold hover:bg-foreground hover:text-background sm:mt-3 sm:gap-2 sm:text-sm"
                >
                  <Plus className="h-4 w-4" /> Ajouter au panier
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
