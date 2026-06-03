import { createFileRoute, Link } from "@tanstack/react-router";
import { products, categories } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { useToast } from "@/components/ui/toast";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Info, Plus, Check, ArrowLeft } from "lucide-react";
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

  const handleAddToCart = (e: React.MouseEvent, product: typeof products[0]) => {
    e.preventDefault();
    setAddingToCart(product.name);
    add(product);
    addToast({ message: `${product.name} ajouté au panier`, type: "success", duration: 2000 });
    setTimeout(() => setAddingToCart(null), 1000);
  };

  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">

        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="inline-flex items-center gap-1 hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Accueil
          </Link>
          <span>/</span>
          <span className="font-medium text-foreground">{cat?.label ?? slug}</span>
        </div>

        <h1 className="font-display mb-2 text-3xl sm:text-4xl">{cat?.label ?? slug}</h1>
        <p className="mb-8 text-sm text-muted-foreground">{filtered.length} produit{filtered.length > 1 ? "s" : ""}</p>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-border bg-card p-12 text-center">
            <p className="text-muted-foreground">Aucun produit disponible dans cette catégorie pour le moment.</p>
            <Link to="/" className="mt-4 inline-flex items-center gap-1 text-sm font-medium hover:underline">
              <ArrowLeft className="h-4 w-4" /> Retour à l'accueil
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {filtered.map((p) => (
              <article key={p.name} className="rounded-2xl border border-border bg-card p-3 transition hover:shadow-md sm:p-4">
                <Link to="/produit/$slug" params={{ slug: p.slug }} className="block">
                  <div className="aspect-square overflow-hidden rounded-xl bg-[color:var(--tile)]/40">
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <h4 className="mt-2 text-sm font-semibold sm:mt-3 sm:text-base">{p.name}</h4>
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{p.desc}</p>
                  <div className="mt-1 text-xs text-muted-foreground">★ ★ ★ ★ ★ {p.rating}</div>
                  <div className="mt-2">
                    <div className="text-base font-bold text-[color:var(--benin-green)] sm:text-lg">{p.price.toLocaleString("fr-FR")}&nbsp;FCFA</div>
                    <div className="text-xs text-muted-foreground line-through">{p.was.toLocaleString("fr-FR")}&nbsp;FCFA</div>
                    <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Info className="h-3 w-3" />
                      <span className={p.stock <= 5 ? "font-semibold text-destructive" : ""}>{p.stock} en stock</span>
                    </div>
                  </div>
                </Link>
                <button
                  onClick={(e) => handleAddToCart(e, p)}
                  disabled={addingToCart === p.name}
                  className={`mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-semibold transition-all duration-200 sm:mt-3 sm:gap-2 sm:text-sm ${
                    addingToCart === p.name
                      ? "border-green-500 bg-green-500 text-white"
                      : "border-foreground bg-background hover:bg-foreground hover:text-background"
                  }`}
                >
                  {addingToCart === p.name ? (
                    <><Check className="h-4 w-4" />Ajouté !</>
                  ) : (
                    <><Plus className="h-4 w-4" />Ajouter au panier</>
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
