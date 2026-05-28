import { useState } from "react";
import { Plus, Tag, Info } from "lucide-react";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/data";

const tabs = ["Baisse de prix", "Textile Wax", "Artisanat", "Cosmétique", "Agroalimentaire", "Bijoux", "Décoration"];

const products = [
  {
    name: "Pagne Wax Premium 6 yards",
    desc: "Coton 100% • Tissé à Cotonou • Motif Akwaba",
    price: 38,
    was: 48,
    stock: 23,
    rating: "4,8/5 (220)",
    image: "/assets/pagne.jpg",
  },
  {
    name: "Beurre de karité brut 500g",
    desc: "Pur, non raffiné • Coopérative de Natitingou • Récolte 2026",
    price: 14,
    was: 19,
    stock: 142,
    rating: "4,9/5 (679)",
    image: "/assets/beurre_de_karite.jpg",
  },
  {
    name: "Statuette Bochio sculptée",
    desc: "Bois d'iroko • Artisan d'Abomey • Pièce unique",
    price: 89,
    was: 110,
    stock: 4,
    rating: "4,7/5 (88)",
    image: "/assets/Statuette_Bochio_sculptée.jpg",
  },
  {
    name: "Café d'Agonlin moulu 250g",
    desc: "Arabica • Torréfaction artisanale • DLC 12/2026",
    price: 9,
    was: 12,
    stock: 86,
    rating: "4,8/5 (412)",
    image: "/assets/cafe.jpg",
  },
];

export function Offers() {
  const [active, setActive] = useState(0);
  const { add } = useCart();
  return (
    <section className="bg-surface-soft py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h3 className="mb-6 text-lg font-semibold">Découvrez nos meilleures offres</h3>
        <div className="rounded-3xl bg-card p-4 md:p-6">
          <div className="grid gap-6 md:grid-cols-[280px_1fr]">
            <div className="relative hidden overflow-hidden rounded-2xl bg-[color:var(--benin-green)] md:block">
              <div className="benin-flag absolute inset-0 opacity-20" />
              <div className="relative flex h-full flex-col justify-end p-6 text-background">
                <p className="font-display text-3xl leading-tight">Le marché de Dantokpa, à portée de clic.</p>
                <p className="mt-2 text-sm text-background/80">Plus de 12 000 références issues des meilleurs vendeurs.</p>
              </div>
            </div>
            <div>
              <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
                {tabs.map((t, i) => (
                  <button
                    key={t}
                    onClick={() => setActive(i)}
                    className={`shrink-0 rounded-2xl border px-4 py-3 text-sm font-medium transition ${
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
                  <article key={p.name} className="rounded-2xl border border-border bg-card p-4">
                    <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[color:var(--tile)]/40">
                      <img
                        src={p.image}
                        alt={p.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-[color:var(--benin-green)]/15 px-2 py-1 text-xs font-medium text-[color:var(--benin-green)]">
                      <Tag className="h-3 w-3" /> Baisse de prix
                    </div>
                    <h4 className="mt-2 font-semibold">{p.name}</h4>
                    <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{p.desc}</p>
                    <div className="mt-2 text-xs text-muted-foreground">★ ★ ★ ★ ★ {p.rating}</div>
                    <div className="mt-3">
                      <div className="text-xl font-bold text-[color:var(--benin-green)]">{p.price},00&nbsp;FCFA</div>
                      <div className="text-xs text-muted-foreground line-through">{p.was},00&nbsp;FCFA</div>
                      <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                        <Info className="h-3 w-3" /> {p.stock} en stock
                      </div>
                    </div>
                    <button
                      onClick={() => add(p as Product)}
                      className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-foreground bg-background py-2 text-sm font-semibold hover:bg-foreground hover:text-background"
                    >
                      <Plus className="h-4 w-4" /> Ajouter au panier
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
