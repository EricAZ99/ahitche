import { products } from "@/lib/data";
import type { Product } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { useToast } from "@/components/ui/toast";
import { Plus, Check } from "lucide-react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";

export function Bestsellers() {
  const { add } = useCart();
  const { addToast } = useToast();
  const [addingToCart, setAddingToCart] = useState<string | null>(null);
  const bestsellers = products.slice(0, 4);

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.preventDefault();
    setAddingToCart(product.name);
    add(product);
    addToast({ message: `${product.name} ajouté au panier`, type: "success", duration: 2000 });
    setTimeout(() => setAddingToCart(null), 1000);
  };

  return (
    <section className="bg-surface-soft pb-12 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-4 flex items-center justify-between sm:mb-6">
          <h3 className="text-lg font-semibold">Découvrez nos meilleures ventes</h3>
          <a href="#" className="text-sm font-medium text-[color:var(--benin-green)] hover:underline">Voir plus</a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {bestsellers.map((product) => (
            <article key={product.name} className="rounded-2xl border border-border bg-card p-3 transition hover:shadow-md sm:p-4">
              <Link to="/produit/$slug" params={{ slug: product.slug }} className="block">
                <div className="aspect-square overflow-hidden rounded-xl bg-[color:var(--tile)]/30">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <h4 className="mt-2 text-sm font-semibold sm:mt-3 sm:text-base">{product.name}</h4>
                <p className="text-xs text-muted-foreground line-clamp-2">{product.desc}</p>
                <div className="mt-2 text-base font-bold sm:mt-3 sm:text-lg">{product.price.toLocaleString("fr-FR")}&nbsp;FCFA</div>
                <div className="text-xs text-muted-foreground line-through">{product.was.toLocaleString("fr-FR")}&nbsp;FCFA neuf</div>
              </Link>
              <button
                onClick={(e) => handleAddToCart(e, product)}
                disabled={addingToCart === product.name}
                className={`mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-semibold transition-all duration-200 sm:mt-3 sm:gap-2 sm:text-sm ${
                  addingToCart === product.name
                    ? "border-green-500 bg-green-500 text-white"
                    : "border-foreground bg-background hover:bg-foreground hover:text-background"
                }`}
              >
                {addingToCart === product.name ? (
                  <><Check className="h-4 w-4" />Ajouté !</>
                ) : (
                  <><Plus className="h-4 w-4" />Ajouter au panier</>
                )}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
