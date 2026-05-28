import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { products, categories } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { useToast } from "@/components/ui/toast";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Plus, Check, Info } from "lucide-react";

export const Route = createFileRoute("/marketplace")({
  component: MarketplacePage,
});

function MarketplacePage() {
  const { add } = useCart();
  const { addToast } = useToast();
  const [addingToCart, setAddingToCart] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("tous");

  const handleAddToCart = (product: typeof products[0]) => {
    setAddingToCart(product.name);
    add(product);
    addToast({ message: `${product.name} ajouté au panier`, type: "success", duration: 2000 });
    setTimeout(() => setAddingToCart(null), 1000);
  };

  const allCategories = [{ label: "Tous", slug: "tous" }, ...categories];
  const filteredProducts =
    activeCategory === "tous"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const grouped =
    activeCategory === "tous"
      ? categories
          .map((cat) => ({
            ...cat,
            items: products.filter((p) => p.category === cat.slug),
          }))
          .filter((g) => g.items.length > 0)
      : [
          {
            slug: activeCategory,
            label: categories.find((c) => c.slug === activeCategory)?.label ?? activeCategory,
            items: filteredProducts,
          },
        ];

  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Accueil</Link>
          <span>/</span>
          <span className="font-medium text-foreground">Marketplace</span>
        </div>

        <div className="mb-8 flex items-center justify-between">
          <h1 className="font-display text-3xl">Tous les produits</h1>
          <span className="text-sm text-muted-foreground">{filteredProducts.length} produits</span>
        </div>

        {/* Filtres catégories */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2 [mask-image:linear-gradient(to_right,transparent_0,black_12px,black_calc(100%-12px),transparent_100%)] md:[mask-image:none]">
          {allCategories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setActiveCategory(cat.slug)}
              className={`shrink-0 rounded-2xl border px-4 py-2 text-sm font-medium transition ${
                activeCategory === cat.slug
                  ? "border-foreground bg-[color:var(--benin-yellow)] text-foreground shadow"
                  : "border-border bg-background hover:border-foreground/40"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Produits groupés par catégorie */}
        <div className="space-y-12">
          {grouped.map((group) => (
            <section key={group.slug}>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold">{group.label}</h2>
                <Link
                  to="/categorie/$slug"
                  params={{ slug: group.slug }}
                  className="text-sm font-medium text-[color:var(--benin-green)] hover:underline"
                >
                  Voir plus
                </Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {group.items.map((p) => (
                  <article key={p.name} className="rounded-2xl border border-border bg-card p-4">
                    <div className="aspect-square overflow-hidden rounded-xl bg-[color:var(--tile)]/30">
                      <img
                        src={p.image}
                        alt={p.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <h4 className="mt-3 font-semibold">{p.name}</h4>
                    <p className="text-xs text-muted-foreground line-clamp-2">{p.desc}</p>
                    <div className="mt-2 text-xs text-muted-foreground">★ ★ ★ ★ ★ {p.rating}</div>
                    <div className="mt-3">
                      <div className="text-lg font-bold text-[color:var(--benin-green)]">{p.price},00&nbsp;FCFA</div>
                      <div className="text-xs text-muted-foreground line-through">{p.was},00&nbsp;FCFA</div>
                      <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                        <Info className="h-3 w-3" /> {p.stock} en stock
                      </div>
                    </div>
                    <button
                      onClick={() => handleAddToCart(p)}
                      disabled={addingToCart === p.name}
                      className={`mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border py-2 text-sm font-semibold transition-all duration-200 ${
                        addingToCart === p.name
                          ? "border-green-500 bg-green-500 text-white"
                          : "border-foreground bg-background hover:bg-foreground hover:text-background"
                      }`}
                    >
                      {addingToCart === p.name ? (
                        <><Check className="h-4 w-4" /> Ajouté !</>
                      ) : (
                        <><Plus className="h-4 w-4" /> Ajouter au panier</>
                      )}
                    </button>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
