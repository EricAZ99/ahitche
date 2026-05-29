import { useState } from "react";
import { X, Star, Plus, Check, ShoppingCart, Package, Tag } from "lucide-react";
import { useCart } from "@/lib/cart";
import { useToast } from "@/components/ui/toast";
import type { Product } from "@/lib/data";

type Review = { author: string; rating: number; comment: string; date: string };

const INITIAL_REVIEWS: Review[] = [
  { author: "Aïcha B.", rating: 5, comment: "Produit de très bonne qualité, livraison rapide !", date: "12 juin 2025" },
  { author: "Koffi M.", rating: 4, comment: "Conforme à la description, je recommande.", date: "3 mai 2025" },
];

function StarRating({ value, onChange }: { value: number; onChange?: (v: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <button
          key={s}
          type={onChange ? "button" : undefined}
          onClick={() => onChange?.(s)}
          onMouseEnter={() => onChange && setHovered(s)}
          onMouseLeave={() => onChange && setHovered(0)}
          className={onChange ? "cursor-pointer" : "cursor-default pointer-events-none"}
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

export function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const { add } = useCart();
  const { addToast } = useToast();
  const [added, setAdded] = useState(false);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [rating, setRating] = useState(0);
  const [author, setAuthor] = useState("");
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const discount = Math.round(((product.was - product.price) / product.was) * 100);
  const avgRating = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;

  function handleAddToCart() {
    add(product);
    setAdded(true);
    addToast({ message: `${product.name} ajouté au panier`, type: "success", duration: 2000 });
    setTimeout(() => setAdded(false), 1500);
  }

  function handleSubmitReview(e: React.FormEvent) {
    e.preventDefault();
    if (!rating || !author.trim() || !comment.trim()) return;
    setReviews((prev) => [
      { author: author.trim(), rating, comment: comment.trim(), date: new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) },
      ...prev,
    ]);
    setRating(0);
    setAuthor("");
    setComment("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm sm:items-center"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-background sm:rounded-3xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <span className="text-sm font-medium text-muted-foreground capitalize">{product.category}</span>
          <button onClick={onClose} className="grid h-8 w-8 place-items-center rounded-full hover:bg-secondary">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto">
          {/* Image + infos */}
          <div className="grid gap-5 p-5 sm:grid-cols-2">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-secondary">
              <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
              {discount > 0 && (
                <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-[color:var(--benin-green)] px-2.5 py-1 text-xs font-bold text-white">
                  <Tag className="h-3 w-3" /> -{discount}%
                </span>
              )}
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-bold leading-tight">{product.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{product.desc}</p>

                <div className="mt-3 flex items-center gap-2">
                  <StarRating value={Math.round(avgRating)} />
                  <span className="text-sm text-muted-foreground">{avgRating.toFixed(1)}/5 ({reviews.length} avis)</span>
                </div>

                <div className="mt-4">
                  <span className="text-2xl font-bold">{product.price.toLocaleString("fr-FR")}&nbsp;FCFA</span>
                  <span className="ml-2 text-sm text-muted-foreground line-through">{product.was.toLocaleString("fr-FR")}&nbsp;FCFA</span>
                </div>

                <div className="mt-3 flex items-center gap-2 text-sm">
                  <Package className="h-4 w-4 text-muted-foreground" />
                  <span className={product.stock <= 5 ? "font-semibold text-destructive" : "text-muted-foreground"}>
                    {product.stock <= 5 ? `Plus que ${product.stock} en stock !` : `${product.stock} en stock`}
                  </span>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-all duration-200 ${
                  added
                    ? "bg-green-500 text-white"
                    : "bg-foreground text-background hover:bg-foreground/90"
                }`}
              >
                {added ? <><Check className="h-4 w-4" /> Ajouté !</> : <><ShoppingCart className="h-4 w-4" /> Ajouter au panier</>}
              </button>
            </div>
          </div>

          {/* Avis */}
          <div className="border-t border-border px-5 py-5">
            <h3 className="mb-4 font-semibold">Avis clients ({reviews.length})</h3>

            <div className="space-y-3">
              {reviews.map((r, i) => (
                <div key={i} className="rounded-2xl bg-secondary/50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold">{r.author}</span>
                    <span className="text-xs text-muted-foreground">{r.date}</span>
                  </div>
                  <StarRating value={r.rating} />
                  <p className="mt-1.5 text-sm text-muted-foreground">{r.comment}</p>
                </div>
              ))}
            </div>

            {/* Formulaire avis */}
            <form onSubmit={handleSubmitReview} className="mt-5 rounded-2xl border border-border p-4">
              <h4 className="mb-3 text-sm font-semibold">Laisser un avis</h4>
              <div className="mb-3">
                <p className="mb-1.5 text-xs text-muted-foreground">Votre note</p>
                <StarRating value={rating} onChange={setRating} />
              </div>
              <input
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Votre prénom"
                className="mb-2 h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-foreground"
              />
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Votre avis…"
                rows={3}
                className="w-full resize-none rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-foreground"
              />
              <button
                type="submit"
                disabled={!rating || !author.trim() || !comment.trim()}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-foreground bg-background py-2.5 text-sm font-semibold transition hover:bg-foreground hover:text-background disabled:opacity-40"
              >
                <Plus className="h-4 w-4" />
                {submitted ? "Avis publié !" : "Publier mon avis"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
