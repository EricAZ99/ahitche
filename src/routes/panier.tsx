import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useCart } from "@/lib/cart";
import { ShoppingBag, Plus, Minus, Trash2, ArrowLeft, CreditCard } from "lucide-react";

export const Route = createFileRoute("/panier")({
  component: PanierPage,
});

function PanierPage() {
  const { items, increment, decrement, remove, total, clear } = useCart();
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-6 py-12">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">Accueil</Link>
          <span>/</span>
          <span className="text-foreground font-medium">Panier</span>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Mon Panier</h1>
            <p className="text-muted-foreground">
              {count > 0 ? `${count} article${count > 1 ? 's' : ''} dans votre panier` : 'Votre panier est vide'}
            </p>
          </div>
          {items.length > 0 && (
            <button 
              onClick={clear}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-destructive border border-destructive/20 rounded-xl hover:bg-destructive/10 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
              Vider le panier
            </button>
          )}
        </div>

        {items.length === 0 ? (
          /* Empty State */
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-muted rounded-full mb-6">
              <ShoppingBag className="h-12 w-12 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold mb-4">Votre panier est vide</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Découvrez nos produits béninois authentiques et ajoutez-les à votre panier pour commencer vos achats.
            </p>
            <Link 
              to="/"
              className="inline-flex items-center gap-2 bg-[color:var(--benin-green)] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[color:var(--benin-green)]/90 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Continuer mes achats
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={item.name} className="bg-card border border-border rounded-2xl p-6">
                  <div className="flex gap-4">
                    {/* Product Image */}
                    <div className="shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-24 h-24 rounded-xl object-cover"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{item.desc}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {/* Quantity Controls */}
                          <div className="flex items-center gap-2 border border-border rounded-xl p-1">
                            <button 
                              onClick={() => decrement(item.name)}
                              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-secondary transition-colors"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="w-8 text-center font-medium">{item.qty}</span>
                            <button 
                              onClick={() => increment(item.name)}
                              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-secondary transition-colors"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>

                          {/* Remove Button */}
                          <button 
                            onClick={() => remove(item.name)}
                            className="flex items-center gap-1 px-3 py-1.5 text-sm text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Supprimer
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <div className="text-lg font-bold text-[color:var(--benin-green)]">
                            {(item.price * item.qty).toLocaleString()},00 FCFA
                          </div>
                          {item.qty > 1 && (
                            <div className="text-xs text-muted-foreground">
                              {item.price},00 FCFA × {item.qty}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-2xl p-6 sticky top-6">
                <h2 className="text-xl font-semibold mb-6">Résumé de la commande</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-sm">
                    <span>Sous-total ({count} article{count > 1 ? 's' : ''})</span>
                    <span className="font-medium">{total().toLocaleString()},00 FCFA</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span>Frais de livraison</span>
                    <span className="text-muted-foreground">Calculés à l'étape suivante</span>
                  </div>
                  
                  <div className="border-t border-border pt-4">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-[color:var(--benin-green)]">{total().toLocaleString()},00 FCFA</span>
                    </div>
                  </div>
                </div>

                {/* Checkout Button */}
                <Link 
                  to="/commande"
                  className="w-full bg-[color:var(--benin-green)] text-white py-4 rounded-xl font-semibold text-sm hover:bg-[color:var(--benin-green)]/90 transition-colors mb-4 flex items-center justify-center gap-2"
                >
                  <CreditCard className="h-4 w-4" />
                  Passer la commande
                </Link>

                {/* Continue Shopping */}
                <Link 
                  to="/"
                  className="w-full border border-border py-3 rounded-xl font-medium text-sm hover:bg-secondary transition-colors flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Continuer mes achats
                </Link>

                {/* Security Info */}
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="text-xs text-muted-foreground space-y-2">
                    <p className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Paiement sécurisé
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Livraison suivie
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Retour gratuit sous 30 jours
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}