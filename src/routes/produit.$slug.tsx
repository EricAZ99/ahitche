import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { products } from "@/lib/data";
import type { Product } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { useToast } from "@/components/ui/toast";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useState } from "react";
import {
  ShoppingCart, Check, Star, ArrowLeft,
  Package, Tag, Shield, Truck, RotateCcw,
} from "lucide-react";

export const Route = createFileRoute("/produit/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return product;
  },
  component: ProductPage,
});

/* ── Star rating ── */
function StarRating({ value, onChange }: { value: number; onChange?: (v: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onChange?.(s)}
          onMouseEnter={() => onChange && setHovered(s)}
          onMouseLeave={() => onChange && setHovered(0)}
          className={onChange ? "cursor-pointer" : "pointer-events-none cursor-default"}
          aria-label={`${s} étoile${s > 1 ? "s" : ""}`}
        >
          <Star
            className={`h-5 w-5 transition-colors ${
              s <= (hovered || value)
                ? "fill-[color:var(--benin-yellow)] text-[color:var(--benin-yellow)]"
                : "text-border"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

/* ── Initial reviews per product ── */
const REVIEWS_MAP: Record<string, { author: string; rating: number; comment: string; date: string }[]> = {
  "pagne-wax-premium-6-yards": [
    { author: "Aïcha B.", rating: 5, comment: "Tissu épais, couleurs éclatantes — exactement ce que je cherchais.", date: "12 juin 2025" },
    { author: "Koffi M.", rating: 4, comment: "Très bonne qualité, livraison rapide depuis Cotonou.", date: "3 mai 2025" },
  ],
  "beurre-de-karite-1kg": [
    { author: "Lucie D.", rating: 5, comment: "Pur et parfumé, ma peau adore !", date: "20 avril 2025" },
  ],
};

function getInitialReviews(slug: string) {
  return REVIEWS_MAP[slug] ?? [
    { author: "Ibrahim S.", rating: 5, comment: "Produit authentique, je recommande vivement.", date: "1 mars 2025" },
  ];
}

/* ── Related products ── */
function RelatedCard({ product }: { product: Product }) {
  return (
    <Link
      to="/produit/$slug"
      params={{ slug: product.slug }}
      className="group rounded-2xl border border-border bg-card p-3 transition hover:shadow-md"
    >
      <div className="aspect-square overflow-hidden rounded-xl bg-secondary">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <p className="mt-2 text-sm font-semibold line-clamp-1">{product.name}</p>
      <p className="text-sm font-bold">{product.price.toLocaleString("fr-FR")} FCFA</p>
    </Link>
  );
}

/* ── Main page ── */
function ProductPage() {
  const product = Route.useLoaderData();
  const { add } = useCart();
  const { addToast } = useToast();
  const [added, setAdded] = useState(false);
  const [qty, setQty] = useState(1);
  const [reviews, setReviews] = useState(() => getInitialReviews(product.slug));
  const [rating, setRating] = useState(0);
  const [author, setAuthor] = useState("");
  const [comment, setComment] = useState("");

  const discount = Math.round(((product.was - product.price) / product.was) * 100);
  const avgRating = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4);

  function handleAddToCart() {
    for (let i = 0; i < qty; i++) add(product);
    setAdded(true);
    addToast({ message: `${product.name} ajouté au panier`, type: "success", duration: 2000 });
    setTimeout(() => setAdded(false), 1500);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!rating || !author.trim() || !comment.trim()) return;
    setReviews((prev) => [
      {
        author: author.trim(),
        rating,
        comment: comment.trim(),
        date: new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }),
      },
      ...prev,
    ]);
    setRating(0);
    setAuthor("");
    setComment("");
    addToast({ message: "Votre avis a été publié !", type: "success", duration: 2000 });
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">

        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="inline-flex items-center gap-1 hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Accueil
          </Link>
          <span>/</span>
          <Link to="/marketplace" className="hover:text-foreground capitalize">{product.category}</Link>
          <span>/</span>
          <span className="text-foreground font-medium line-clamp-1">{product.name}</span>
        </div>

        {/* Product block */}
        <div className="grid gap-8 lg:grid-cols-2">

          {/* Image */}
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-secondary">
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
            {discount > 0 && (
              <span className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-[color:var(--benin-green)] px-3 py-1.5 text-sm font-bold text-white">
                <Tag className="h-3.5 w-3.5" /> -{discount}%
              </span>
            )}
          </div>

          {/* Infos */}
          <div className="flex flex-col">
            <span className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium capitalize text-muted-foreground w-fit">
              {product.category}
            </span>

            <h1 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">{product.name}</h1>
            <p className="mt-2 text-muted-foreground">{product.desc}</p>

            {/* Rating summary */}
            <div className="mt-4 flex items-center gap-3">
              <StarRating value={Math.round(avgRating)} />
              <span className="text-sm text-muted-foreground">
                {avgRating.toFixed(1)}/5 — {reviews.length} avis
              </span>
            </div>

            {/* Price */}
            <div className="mt-5 flex items-end gap-3">
              <span className="text-4xl font-bold">{product.price.toLocaleString("fr-FR")}</span>
              <span className="mb-1 text-lg font-medium text-muted-foreground">FCFA</span>
              <span className="mb-1 text-sm text-muted-foreground line-through">{product.was.toLocaleString("fr-FR")} FCFA</span>
            </div>

            {/* Stock */}
            <div className="mt-3 flex items-center gap-2 text-sm">
              <Package className="h-4 w-4 text-muted-foreground" />
              <span className={product.stock <= 5 ? "font-semibold text-destructive" : "text-muted-foreground"}>
                {product.stock <= 5 ? `⚠ Plus que ${product.stock} en stock !` : `${product.stock} articles en stock`}
              </span>
            </div>

            {/* Qty + CTA */}
            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center rounded-xl border border-border">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-4 py-3 text-lg font-bold hover:bg-secondary rounded-l-xl transition"
                >−</button>
                <span className="w-10 text-center text-sm font-semibold">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  className="px-4 py-3 text-lg font-bold hover:bg-secondary rounded-r-xl transition"
                >+</button>
              </div>
              <button
                onClick={handleAddToCart}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold transition-all duration-200 ${
                  added ? "bg-green-500 text-white" : "bg-foreground text-background hover:bg-foreground/90"
                }`}
              >
                {added ? <><Check className="h-4 w-4" /> Ajouté !</> : <><ShoppingCart className="h-4 w-4" /> Ajouter au panier</>}
              </button>
            </div>

            {/* Guarantees */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { icon: Shield, label: "Vendeur vérifié" },
                { icon: Truck, label: "Livraison suivie" },
                { icon: RotateCcw, label: "Retour 30 jours" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5 rounded-2xl bg-secondary/60 p-3 text-center">
                  <Icon className="h-5 w-5 text-muted-foreground" />
                  <span className="text-xs font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-14">
          <h2 className="text-2xl font-bold">Avis clients <span className="text-muted-foreground text-lg font-normal">({reviews.length})</span></h2>

          {/* Average visual */}
          <div className="mt-4 flex items-center gap-4 rounded-2xl bg-secondary/50 p-5">
            <span className="font-display text-6xl font-bold">{avgRating.toFixed(1)}</span>
            <div>
              <StarRating value={Math.round(avgRating)} />
              <p className="mt-1 text-sm text-muted-foreground">Basé sur {reviews.length} avis</p>
            </div>
          </div>

          {/* List */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {reviews.map((r, i) => (
              <div key={i} className="rounded-2xl border border-border bg-card p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold">{r.author}</p>
                    <StarRating value={r.rating} />
                  </div>
                  <span className="shrink-0 text-xs text-muted-foreground">{r.date}</span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{r.comment}</p>
              </div>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-8 rounded-3xl border border-border bg-card p-6">
            <h3 className="mb-5 text-lg font-semibold">Laisser un avis</h3>
            <div className="mb-4">
              <p className="mb-2 text-sm font-medium">Votre note</p>
              <StarRating value={rating} onChange={setRating} />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Votre prénom"
                className="h-11 rounded-xl border border-border bg-background px-4 text-sm outline-none focus:border-foreground"
              />
              <input
                placeholder="Votre pays (optionnel)"
                className="h-11 rounded-xl border border-border bg-background px-4 text-sm outline-none focus:border-foreground"
              />
            </div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Partagez votre expérience avec ce produit…"
              rows={4}
              className="mt-3 w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground"
            />
            <button
              type="submit"
              disabled={!rating || !author.trim() || !comment.trim()}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-foreground px-6 py-3 text-sm font-semibold text-background transition hover:bg-foreground/90 disabled:opacity-40"
            >
              <Star className="h-4 w-4" /> Publier mon avis
            </button>
          </form>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-14">
            <h2 className="mb-5 text-2xl font-bold">Vous aimerez aussi</h2>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {related.map((p) => <RelatedCard key={p.slug} product={p} />)}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
