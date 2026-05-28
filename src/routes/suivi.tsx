import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useAuth } from "@/lib/auth";
import { useState, useEffect } from "react";
import { 
  Package, 
  Truck, 
  MapPin, 
  Clock, 
  CheckCircle, 
  Phone,
  User,
  Calendar,
  Navigation,
  AlertCircle,
  RefreshCw
} from "lucide-react";

export const Route = createFileRoute("/suivi")({
  component: SuiviPage,
});

// Données mockées de suivi
const MOCK_TRACKING_DATA = {
  "BJ789123456": {
    orderId: "CMD-789123",
    status: "delivered",
    currentLocation: "Cotonou, Bénin",
    estimatedDelivery: "2024-12-17",
    actualDelivery: "2024-12-17",
    carrier: "Bénin Express",
    driverName: "Koffi Mensah",
    driverPhone: "+229 97 XX XX XX",
    vehicleType: "Moto",
    timeline: [
      {
        status: "confirmed",
        title: "Commande confirmée",
        description: "Votre commande a été confirmée et est en préparation",
        timestamp: "2024-12-15T10:30:00Z",
        location: "Entrepôt Cotonou",
        completed: true
      },
      {
        status: "prepared",
        title: "Commande préparée",
        description: "Vos articles ont été emballés et sont prêts pour l'expédition",
        timestamp: "2024-12-15T14:20:00Z",
        location: "Entrepôt Cotonou",
        completed: true
      },
      {
        status: "shipped",
        title: "Commande expédiée",
        description: "Votre commande a été prise en charge par notre transporteur",
        timestamp: "2024-12-16T08:15:00Z",
        location: "Centre de tri Cotonou",
        completed: true
      },
      {
        status: "in_transit",
        title: "En cours de livraison",
        description: "Le livreur est en route vers votre adresse",
        timestamp: "2024-12-17T09:45:00Z",
        location: "Fidjrossè, Cotonou",
        completed: true
      },
      {
        status: "delivered",
        title: "Livraison effectuée",
        description: "Votre commande a été livrée avec succès",
        timestamp: "2024-12-17T11:30:00Z",
        location: "Quartier Fidjrossè, Cotonou",
        completed: true
      }
    ]
  },
  "BJ456789123": {
    orderId: "CMD-456789",
    status: "in_transit",
    currentLocation: "En route vers Parakou",
    estimatedDelivery: "2024-12-18",
    carrier: "Bénin Express",
    driverName: "Adjovi Sègnon",
    driverPhone: "+229 96 XX XX XX",
    vehicleType: "Camionnette",
    timeline: [
      {
        status: "confirmed",
        title: "Commande confirmée",
        description: "Votre commande a été confirmée et est en préparation",
        timestamp: "2024-12-10T09:00:00Z",
        location: "Entrepôt Cotonou",
        completed: true
      },
      {
        status: "prepared",
        title: "Commande préparée",
        description: "Vos articles ont été emballés et sont prêts pour l'expédition",
        timestamp: "2024-12-10T16:30:00Z",
        location: "Entrepôt Cotonou",
        completed: true
      },
      {
        status: "shipped",
        title: "Commande expédiée",
        description: "Votre commande a été prise en charge par notre transporteur",
        timestamp: "2024-12-11T07:00:00Z",
        location: "Centre de tri Cotonou",
        completed: true
      },
      {
        status: "in_transit",
        title: "En cours de livraison",
        description: "Le livreur est en route vers votre adresse",
        timestamp: "2024-12-17T08:00:00Z",
        location: "Route Cotonou-Parakou",
        completed: true,
        current: true
      },
      {
        status: "delivered",
        title: "Livraison prévue",
        description: "Votre commande sera livrée aujourd'hui",
        timestamp: "2024-12-18T14:00:00Z",
        location: "Parakou, Borgou",
        completed: false
      }
    ]
  }
};

function SuiviPage() {
  const { isAuthenticated } = useAuth();
  const [trackingNumber, setTrackingNumber] = useState("");
  const [trackingData, setTrackingData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Auto-refresh toutes les 30 secondes pour simuler les mises à jour en temps réel
  useEffect(() => {
    if (trackingData) {
      const interval = setInterval(() => {
        setLastUpdate(new Date());
      }, 30000);
      return () => clearInterval(interval);
    }
  }, [trackingData]);

  const handleTrackingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingNumber.trim()) {
      setError("Veuillez saisir un numéro de suivi");
      return;
    }

    setIsLoading(true);
    setError("");

    // Simulation d'une requête API
    setTimeout(() => {
      const data = MOCK_TRACKING_DATA[trackingNumber as keyof typeof MOCK_TRACKING_DATA];
      if (data) {
        setTrackingData(data);
        setError("");
      } else {
        setError("Numéro de suivi introuvable. Vérifiez le numéro et réessayez.");
        setTrackingData(null);
      }
      setIsLoading(false);
    }, 1500);
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered": return "text-green-600 bg-green-100";
      case "in_transit": return "text-blue-600 bg-blue-100";
      case "shipped": return "text-orange-600 bg-orange-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Suivi de livraison</h1>
          <p className="text-muted-foreground">Suivez votre commande en temps réel</p>
        </div>

        {/* Formulaire de recherche */}
        <div className="bg-card border border-border rounded-2xl p-6 mb-8">
          <form onSubmit={handleTrackingSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Numéro de suivi</label>
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <Package className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    placeholder="Ex: BJ789123456"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-border focus:border-[color:var(--benin-green)] focus:outline-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-3 bg-[color:var(--benin-green)] text-white rounded-xl font-semibold hover:bg-[color:var(--benin-green)]/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Recherche...
                    </div>
                  ) : (
                    "Suivre"
                  )}
                </button>
              </div>
            </div>
            
            {error && (
              <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                <AlertCircle className="h-4 w-4" />
                {error}
              </div>
            )}
          </form>

          {/* Numéros d'exemple */}
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground mb-2">Numéros d'exemple pour tester :</p>
            <div className="flex flex-wrap gap-2">
              {Object.keys(MOCK_TRACKING_DATA).map((number) => (
                <button
                  key={number}
                  onClick={() => setTrackingNumber(number)}
                  className="text-xs px-3 py-1 bg-muted hover:bg-muted/80 rounded-lg transition-colors"
                >
                  {number}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Résultats de suivi */}
        {trackingData && (
          <div className="space-y-6">
            {/* En-tête de suivi */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-semibold">Commande {trackingData.orderId}</h2>
                  <p className="text-sm text-muted-foreground">Numéro de suivi: {trackingNumber}</p>
                </div>
                <div className="text-right">
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(trackingData.status)}`}>
                    {trackingData.status === "delivered" && <CheckCircle className="h-4 w-4" />}
                    {trackingData.status === "in_transit" && <Truck className="h-4 w-4" />}
                    {trackingData.status === "shipped" && <Package className="h-4 w-4" />}
                    {trackingData.status === "delivered" ? "Livrée" : 
                     trackingData.status === "in_transit" ? "En cours de livraison" : "Expédiée"}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Dernière mise à jour: {lastUpdate.toLocaleTimeString('fr-FR')}
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Informations de livraison */}
                <div>
                  <h3 className="font-medium mb-3 flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Localisation actuelle
                  </h3>
                  <p className="text-sm mb-4">{trackingData.currentLocation}</p>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>
                        {trackingData.status === "delivered" 
                          ? `Livrée le ${new Date(trackingData.actualDelivery).toLocaleDateString('fr-FR')}`
                          : `Livraison prévue le ${new Date(trackingData.estimatedDelivery).toLocaleDateString('fr-FR')}`
                        }
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Truck className="h-4 w-4 text-muted-foreground" />
                      <span>Transporteur: {trackingData.carrier}</span>
                    </div>
                  </div>
                </div>

                {/* Informations du livreur */}
                {trackingData.driverName && (
                  <div>
                    <h3 className="font-medium mb-3 flex items-center gap-2">
                      <User className="h-4 w-4" />
                      Livreur
                    </h3>
                    <div className="space-y-2 text-sm">
                      <p><strong>Nom:</strong> {trackingData.driverName}</p>
                      <p><strong>Véhicule:</strong> {trackingData.vehicleType}</p>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span>{trackingData.driverPhone}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Carte mockée */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <Navigation className="h-4 w-4" />
                  Suivi en temps réel
                </h3>
                <button 
                  onClick={() => setLastUpdate(new Date())}
                  className="flex items-center gap-2 px-3 py-1 text-sm border border-border rounded-lg hover:bg-secondary transition-colors"
                >
                  <RefreshCw className="h-3 w-3" />
                  Actualiser
                </button>
              </div>
              
              {/* Carte simulée */}
              <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-xl p-8 text-center border-2 border-dashed border-border">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[color:var(--benin-green)] text-white rounded-full mb-4">
                  <MapPin className="h-8 w-8" />
                </div>
                <h4 className="font-semibold mb-2">Carte interactive</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Suivez la position de votre livreur en temps réel
                </p>
                <div className="text-xs text-muted-foreground">
                  📍 Position actuelle: {trackingData.currentLocation}
                </div>
              </div>
            </div>

            {/* Timeline de suivi */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-semibold mb-6 flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Historique de livraison
              </h3>
              
              <div className="space-y-6">
                {trackingData.timeline.map((event: any, index: number) => (
                  <div key={index} className="flex gap-4">
                    {/* Timeline indicator */}
                    <div className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        event.completed 
                          ? "bg-[color:var(--benin-green)] text-white" 
                          : "bg-muted text-muted-foreground"
                      }`}>
                        {event.completed ? (
                          <CheckCircle className="h-4 w-4" />
                        ) : (
                          <Clock className="h-4 w-4" />
                        )}
                      </div>
                      {index < trackingData.timeline.length - 1 && (
                        <div className={`w-0.5 h-12 mt-2 ${
                          event.completed ? "bg-[color:var(--benin-green)]" : "bg-muted"
                        }`} />
                      )}
                    </div>

                    {/* Event content */}
                    <div className="flex-1 pb-6">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className={`font-medium ${event.current ? "text-[color:var(--benin-green)]" : ""}`}>
                          {event.title}
                        </h4>
                        {event.current && (
                          <span className="text-xs bg-[color:var(--benin-green)] text-white px-2 py-0.5 rounded-full">
                            En cours
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{event.description}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>{formatTimestamp(event.timestamp)}</span>
                        <span>📍 {event.location}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Link 
                to="/historique"
                className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl hover:bg-secondary transition-colors"
              >
                Voir l'historique complet
              </Link>
              {trackingData.status !== "delivered" && (
                <button className="flex items-center gap-2 px-4 py-2 text-destructive border border-destructive/20 rounded-xl hover:bg-destructive/10 transition-colors">
                  Signaler un problème
                </button>
              )}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}