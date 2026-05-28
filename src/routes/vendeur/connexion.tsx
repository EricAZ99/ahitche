import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Eye, EyeOff, Mail, Lock, ArrowLeft } from "lucide-react";
import { useVendor } from "@/lib/vendor";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/vendeur/connexion")({
  component: VendeurConnexionPage,
});

function VendeurConnexionPage() {
  const navigate = useNavigate();
  const { login } = useVendor();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      const vendor = {
        id: "vendor-demo",
        name: "Koffi Mensah",
        email: formData.email,
        phone: "+229 97 12 34 56",
        businessName: "Atelier Wax Tradition",
        businessType: "Textile et mode",
        address: "Quartier Ganhi, Cotonou",
        city: "Cotonou",
        verified: true,
        joinedAt: "2024-01-15T10:00:00Z",
        totalSales: 2450000,
        totalOrders: 156,
        rating: 4.8
      };

      login(vendor);
      setIsLoading(false);
      navigate({ to: "/vendeur/dashboard" });
    }, 1500);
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
          <h1 className="text-2xl font-bold mb-2">Espace vendeur</h1>
          <p className="text-muted-foreground">Connectez-vous à votre compte</p>
        </div>

        <div className="bg-background border border-border rounded-2xl shadow-xl p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="votre@email.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-border focus:border-[color:var(--benin-green)] focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Mot de passe</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  placeholder="Votre mot de passe"
                  className="w-full pl-10 pr-12 py-3 rounded-xl border border-border focus:border-[color:var(--benin-green)] focus:outline-none transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded border-border" />
                <span className="text-muted-foreground">Se souvenir de moi</span>
              </label>
              <button type="button" className="text-[color:var(--benin-green)] hover:underline">
                Mot de passe oublié ?
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[color:var(--benin-green)] text-white py-4 rounded-xl font-semibold hover:bg-[color:var(--benin-green)]/90 disabled:opacity-50 transition-colors"
            >
              {isLoading ? "Connexion..." : "Se connecter"}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-border text-center">
            <p className="text-sm text-muted-foreground mb-3">
              Pas encore de compte vendeur ?
            </p>
            <Link
              to="/vendeur/inscription"
              className="text-sm font-semibold text-[color:var(--benin-green)] hover:underline"
            >
              Créer un compte vendeur
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}