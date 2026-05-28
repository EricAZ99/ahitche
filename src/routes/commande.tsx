import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/components/ui/toast";
import { useState, useEffect } from "react";
import { 
  ArrowLeft, 
  MapPin, 
  Truck, 
  CreditCard, 
  Shield, 
  Clock,
  User,
  Mail,
  Phone,
  Home
} from "lucide-react";

export const Route = createFileRoute("/commande")({
  component: CommandePage,
});

// Configuration des frais de livraison
const SHIPPING_RATES = {
  local: { name: "Livraison locale (Cotonou)", price: 1500, days: "1-2 jours" },
  national: { name: "Livraison nationale (Bénin)", price: 3000, days: "2-4 jours" },
  international: { name: "Livraison internationale", price: 8500, days: "7-14 jours" }
};

const BENIN_CITIES = [
  "Cotonou", "Porto-Novo", "Parakou", "Djougou", "Bohicon", "Kandi", 
  "Abomey", "Natitingou", "Lokossa", "Ouidah", "Savalou", "Pobè"
];

function CommandePage() {
  const navigate = useNavigate();
  const { items, total, clear } = useCart();
  const { user, isAuthenticated } = useAuth();
  const { addToast } = useToast();
  
  const [formData, setFormData] = useState({
    // Informations personnelles
    firstName: user?.name?.split(' ')[0] || "",
    lastName: user?.name?.split(' ').slice(1).join(' ') || "",
    email: user?.email || "",
    phone: "",
    
    // Adresse de livraison
    address: "",
    city: "",
    country: "Bénin",
    postalCode: "",
    
    // Méthode de paiement
    paymentMethod: "card",
    
    // Notes
    notes: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [shippingType, setShippingType] = useState<keyof typeof SHIPPING_RATES>("local");
  const [isProcessing, setIsProcessing] = useState(false);

  // Calcul automatique des frais de livraison
  useEffect(() => {
    if (formData.country !== "Bénin") {
      setShippingType("international");
    } else if (BENIN_CITIES.includes(formData.city)) {
      setShippingType(formData.city === "Cotonou" ? "local" : "national");
    } else {
      setShippingType("national");
    }
  }, [formData.city, formData.country]);

  // Redirection si panier vide
  if (items.length === 0) {
    return (
      <>
        <Header />
        <main className="mx-auto max-w-4xl px-6 py-12">
          <div className="text-center py-16">
            <h1 className="text-2xl font-bold mb-4">Panier vide</h1>
            <p className="text-muted-foreground mb-8">
              Vous devez ajouter des articles à votre panier avant de passer commande.
            </p>
            <Link 
              to="/"
              className="inline-flex items-center gap-2 bg-[color:var(--benin-green)] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[color:var(--benin-green)]/90 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour aux achats
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const subtotal = total();
  const shippingCost = SHIPPING_RATES[shippingType].price;
  const finalTotal = subtotal + shippingCost;

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName) newErrors.firstName = "Le prénom est requis";
    if (!formData.lastName) newErrors.lastName = "Le nom est requis";
    if (!formData.email) newErrors.email = "L'email est requis";
    if (!formData.phone) newErrors.phone = "Le téléphone est requis";
    if (!formData.address) newErrors.address = "L'adresse est requise";
    if (!formData.city) newErrors.city = "La ville est requise";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsProcessing(true);

    // Simulation du traitement de commande
    setTimeout(() => {
      const orderId = `CMD-${Date.now().toString().slice(-6)}`;
      
      // Vider le panier
      clear();
      
      // Notification de succès
      addToast({
        message: `Commande ${orderId} confirmée ! Vous recevrez un email de confirmation.`,
        type: "success",
        duration: 5000
      });

      setIsProcessing(false);
      
      // Redirection vers la page d'accueil
      navigate({ to: "/" });
    }, 3000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-6 py-12">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">Accueil</Link>
          <span>/</span>
          <Link to="/panier" className="hover:text-foreground transition-colors">Panier</Link>
          <span>/</span>
          <span className="text-foreground font-medium">Commande</span>
        </div>

        <h1 className="text-3xl font-bold mb-8">Finaliser ma commande</h1>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
          {/* Formulaire */}
          <div className="lg:col-span-2 space-y-8">
            {/* Informations personnelles */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <User className="h-5 w-5" />
                Informations personnelles
              </h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Prénom *</label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.firstName ? "border-destructive" : "border-border"
                    } focus:border-[color:var(--benin-green)] focus:outline-none transition-colors`}
                  />
                  {errors.firstName && <p className="text-xs text-destructive mt-1">{errors.firstName}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Nom *</label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.lastName ? "border-destructive" : "border-border"
                    } focus:border-[color:var(--benin-green)] focus:outline-none transition-colors`}
                  />
                  {errors.lastName && <p className="text-xs text-destructive mt-1">{errors.lastName}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
                        errors.email ? "border-destructive" : "border-border"
                      } focus:border-[color:var(--benin-green)] focus:outline-none transition-colors`}
                    />
                  </div>
                  {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Téléphone *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      placeholder="+229 XX XX XX XX"
                      className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
                        errors.phone ? "border-destructive" : "border-border"
                      } focus:border-[color:var(--benin-green)] focus:outline-none transition-colors`}
                    />
                  </div>
                  {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
                </div>
              </div>
            </div>

            {/* Adresse de livraison */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Adresse de livraison
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Adresse complète *</label>
                  <div className="relative">
                    <Home className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <textarea
                      value={formData.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                      placeholder="Numéro, rue, quartier..."
                      rows={3}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
                        errors.address ? "border-destructive" : "border-border"
                      } focus:border-[color:var(--benin-green)] focus:outline-none transition-colors resize-none`}
                    />
                  </div>
                  {errors.address && <p className="text-xs text-destructive mt-1">{errors.address}</p>}
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Ville *</label>
                    <select
                      value={formData.city}
                      onChange={(e) => handleInputChange("city", e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.city ? "border-destructive" : "border-border"
                      } focus:border-[color:var(--benin-green)] focus:outline-none transition-colors`}
                    >
                      <option value="">Sélectionner une ville</option>
                      {BENIN_CITIES.map(city => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                      <option value="Autre">Autre ville</option>
                    </select>
                    {errors.city && <p className="text-xs text-destructive mt-1">{errors.city}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Pays</label>
                    <select
                      value={formData.country}
                      onChange={(e) => handleInputChange("country", e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-border focus:border-[color:var(--benin-green)] focus:outline-none transition-colors"
                    >
                      <option value="Bénin">Bénin</option>
                      <option value="Togo">Togo</option>
                      <option value="Nigeria">Nigeria</option>
                      <option value="Ghana">Ghana</option>
                      <option value="Burkina Faso">Burkina Faso</option>
                      <option value="France">France</option>
                      <option value="Canada">Canada</option>
                      <option value="États-Unis">États-Unis</option>
                      <option value="Autre">Autre</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Code postal</label>
                    <input
                      type="text"
                      value={formData.postalCode}
                      onChange={(e) => handleInputChange("postalCode", e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-border focus:border-[color:var(--benin-green)] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Frais de livraison calculés */}
                <div className="bg-muted/50 rounded-xl p-4 mt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Truck className="h-4 w-4 text-[color:var(--benin-green)]" />
                    <span className="font-medium">Livraison sélectionnée</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{SHIPPING_RATES[shippingType].name}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {SHIPPING_RATES[shippingType].days}
                      </p>
                    </div>
                    <span className="font-bold text-[color:var(--benin-green)]">
                      {shippingCost.toLocaleString()},00 FCFA
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Méthode de paiement */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Méthode de paiement
              </h2>
              
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-4 border border-border rounded-xl cursor-pointer hover:bg-secondary transition-colors">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === "card"}
                    onChange={(e) => handleInputChange("paymentMethod", e.target.value)}
                    className="text-[color:var(--benin-green)]"
                  />
                  <CreditCard className="h-5 w-5" />
                  <div>
                    <p className="font-medium">Carte bancaire</p>
                    <p className="text-sm text-muted-foreground">Visa, Mastercard, American Express</p>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-4 border border-border rounded-xl cursor-pointer hover:bg-secondary transition-colors">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="mobile"
                    checked={formData.paymentMethod === "mobile"}
                    onChange={(e) => handleInputChange("paymentMethod", e.target.value)}
                    className="text-[color:var(--benin-green)]"
                  />
                  <Phone className="h-5 w-5" />
                  <div>
                    <p className="font-medium">Paiement mobile</p>
                    <p className="text-sm text-muted-foreground">MTN Mobile Money, Moov Money</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Notes */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-4">Notes de commande (optionnel)</h2>
              <textarea
                value={formData.notes}
                onChange={(e) => handleInputChange("notes", e.target.value)}
                placeholder="Instructions spéciales pour la livraison..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-border focus:border-[color:var(--benin-green)] focus:outline-none transition-colors resize-none"
              />
            </div>
          </div>

          {/* Résumé de commande */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-2xl p-6 sticky top-6">
              <h2 className="text-xl font-semibold mb-6">Résumé de commande</h2>
              
              {/* Articles */}
              <div className="space-y-3 mb-6">
                {items.map((item) => (
                  <div key={item.name} className="flex gap-3">
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm line-clamp-1">{item.name}</p>
                      <p className="text-xs text-muted-foreground">Qté: {item.qty}</p>
                    </div>
                    <span className="text-sm font-medium">{(item.price * item.qty).toLocaleString()},00 FCFA</span>
                  </div>
                ))}
              </div>

              {/* Totaux */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span>Sous-total</span>
                  <span>{subtotal.toLocaleString()},00 FCFA</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Livraison</span>
                  <span>{shippingCost.toLocaleString()},00 FCFA</span>
                </div>
                <div className="border-t border-border pt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-[color:var(--benin-green)]">{finalTotal.toLocaleString()},00 FCFA</span>
                  </div>
                </div>
              </div>

              {/* Bouton de commande */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-[color:var(--benin-green)] text-white py-4 rounded-xl font-semibold hover:bg-[color:var(--benin-green)]/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors mb-4"
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Traitement en cours...
                  </div>
                ) : (
                  `Confirmer la commande • ${finalTotal.toLocaleString()},00 FCFA`
                )}
              </button>

              {/* Sécurité */}
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Shield className="h-4 w-4 text-green-500" />
                <span>Paiement sécurisé SSL</span>
              </div>
            </div>
          </div>
        </form>
      </main>
      <Footer />
    </>
  );
}