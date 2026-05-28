import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { useVendor } from "@/lib/vendor";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/vendeur/inscription")({
  component: VendeurInscriptionPage,
});

function VendeurInscriptionPage() {
  const navigate = useNavigate();
  const { login } = useVendor();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    businessName: "",
    businessType: "artisanat",
    acceptTerms: false
  });
  
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      const vendor = {
        id: Math.random().toString(36).substr(2, 9),
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        phone: formData.phone,
        businessName: formData.businessName,
        businessType: formData.businessType,
        address: "",
        city: "",
        verified: false,
        joinedAt: new Date().toISOString(),
        totalSales: 0,
        totalOrders: 0,
        rating: 0
      };

      login(vendor);
      setIsLoading(false);
      navigate({ to: "/vendeur/dashboard" });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-[color:var(--benin-green)]/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Retour à l'accueil
        </Link>

        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <img 
              src="/assets/logo-removebg-preview.png" 
              alt="Ahì Tché" 
              className="h-8 w-auto"
            />
          </div>
          <h1 className="text-2xl font-bold mb-2">Devenir vendeur</h1>
          <p className="text-muted-foreground">Rejoignez notre marketplace</p>
        </div>

        <div className="bg-background border border-border rounded-2xl shadow-xl p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Prénom"
                value={formData.firstName}
                onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                className="px-4 py-3 rounded-xl border border-border focus:border-[color:var(--benin-green)] focus:outline-none"
                required
              />
              <input
                type="text"
                placeholder="Nom"
                value={formData.lastName}
                onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                className="px-4 py-3 rounded-xl border border-border focus:border-[color:var(--benin-green)] focus:outline-none"
                required
              />
            </div>

            <input
              type="email"
              placeholder="Email professionnel"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl border border-border focus:border-[color:var(--benin-green)] focus:outline-none"
              required
            />

            <input
              type="tel"
              placeholder="Téléphone (+229 XX XX XX XX)"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl border border-border focus:border-[color:var(--benin-green)] focus:outline-none"
              required
            />

            <input
              type="text"
              placeholder="Nom de votre entreprise"
              value={formData.businessName}
              onChange={(e) => setFormData(prev => ({ ...prev, businessName: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl border border-border focus:border-[color:var(--benin-green)] focus:outline-none"
              required
            />

            <select
              value={formData.businessType}
              onChange={(e) => setFormData(prev => ({ ...prev, businessType: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl border border-border focus:border-[color:var(--benin-green)] focus:outline-none"
            >
              <option value="artisanat">Artisanat traditionnel</option>
              <option value="textile">Textile et mode</option>
              <option value="cosmetique">Cosmétique naturelle</option>
              <option value="agroalimentaire">Agroalimentaire</option>
              <option value="autre">Autre</option>
            </select>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Mot de passe"
                value={formData.password}
                onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                className="w-full px-4 py-3 pr-12 rounded-xl border border-border focus:border-[color:var(--benin-green)] focus:outline-none"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={formData.acceptTerms}
                onChange={(e) => setFormData(prev => ({ ...prev, acceptTerms: e.target.checked }))}
                className="mt-1 rounded"
                required
              />
              <span className="text-sm text-muted-foreground">
                J'accepte les conditions générales et la charte vendeur
              </span>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[color:var(--benin-green)] text-white py-4 rounded-xl font-semibold hover:bg-[color:var(--benin-green)]/90 disabled:opacity-50 transition-colors"
            >
              {isLoading ? "Création du compte..." : "Créer mon compte vendeur"}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-border text-center">
            <Link to="/vendeur/connexion" className="text-sm text-[color:var(--benin-green)] hover:underline">
              Déjà vendeur ? Se connecter
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}