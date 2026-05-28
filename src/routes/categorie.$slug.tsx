import { createFileRoute, Link } from "@tanstack/react-router";
import { products, categories } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { useToast } from "@/components/ui/toast";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Info, Plus, Check } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/categorie/$slug")({
  component: CategoryPage,
});

function CategoryPage() {
  const { slug } = Route.useParams();
  const { add } = useCart();
  const { addToast } = useToast();
  const [addingToCart, setAddingToCart] = useState<string | null>(null);
  const cat = categories.find((c) => c.slug === slug);
  const filtered = products.filter((p) => p.category === slug);

  const handleAddToCart = (product: typeof products[0]) => {
    setAddingToCart(product.name);
    add(product);
    addToast({
      message: `${product.name} ajouté au panier`,
      type: "success",
      duration: 2000
    });
    
    // Reset button state after animation
    setTimeout(() => {
      setAddingToCart(null);
    }, 1000);
  };

  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Accueil</Link>
          <span>/</span>
          <span className="text-foreground font-medium">{cat?.label ?? slug}</span>
        </div>

        <h1 className="font-display text-3xl mb-8">{cat?.label ?? slug}</h1>

        {filtered.length === 0 ? (
          <p className="text-muted-foreground">Aucun produit disponible dans cette catégorie pour le moment.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((p) => (
              <article key={p.name} className="rounded-2xl border border-border bg-card p-4">
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[color:var(--tile)]/40">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <h4 className="mt-3 font-semibold">{p.name}</h4>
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
                  onClick={() => handleAddToCart(p)}
                  disabled={addingToCart === p.name}
                  className={`mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border py-2 text-sm font-semibold transition-all duration-200 ${
                    addingToCart === p.name
                      ? "border-green-500 bg-green-500 text-white"
                      : "border-foreground bg-background hover:bg-foreground hover:text-background"
                  }`}
                >
                  {addingToCart === p.name ? (
                    <>
                      <Check className="h-4 w-4" />
                      Ajouté !
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      Ajouter au panier
                    </>
                  )}
                </button>
              </article>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
