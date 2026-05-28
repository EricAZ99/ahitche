import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useAuth } from "@/lib/auth";
import { useState } from "react";
import { 
  Package, 
  Clock, 
  CheckCircle, 
  Truck, 
  Eye, 
  Download,
  RefreshCw,
  AlertCircle,
  Calendar,
  MapPin,
  CreditCard
} from "lucide-react";

export const Route = createFileRoute("/historique")({
  component: HistoriquePage,
});

// Données simulées des commandes
const MOCK_ORDERS = [
  {
    id: "CMD-789123",
    date: "2024-12-15",
    status: "delivered",
    total: 45500,
    items: [
      { name: "Pagne Wax Premium 6 yards", qty: 1, price: 38000, image: "/assets/pagne.jpg" },
      { name: "Beurre de karité brut 500g", qty: 1, price: 14000, image: "/assets/beurre_de_karite.jpg" }
    ],
    shipping: {
      address: "Quartier Fidjrossè, Cotonou",
      method: "Livraison locale",
      cost: 1500
    },
    tracking: "BJ789123456",
    deliveredAt: "2024-12-17"
  },
  {
    id: "CMD-456789",
    date: "2024-12-10",
    status: "shipped",
    total: 67000,
    items: [
      { name: "Statuette Bochio sculptée", qty: 1, price: 89000, image: "/assets/Statuette_Bochio_sculptée.jpg" }
    ],
    shipping: {
      address: "Parakou, Borgou",
      method: "Livraison nationale",
      cost: 3000
    },
    tracking: "BJ456789123",
    estimatedDelivery: "2024-12-18"
  },
  {
    id: "CMD-123456",
    date: "2024-12-05",
    status: "processing",
    total: 32000,
    items: [
      { name: "Café d'Agonlin moulu 250g", qty: 2, price: 9000, image: "/assets/cafe.jpg" },
      { name: "Ananas pain de sucre", qty: 1, price: 18000, image: "/assets/cafe.jpg" }
    ],
    shipping: {
      address: "Porto-Novo, Ouémé",
      method: "Livraison nationale",
      cost: 3000
    }
  },
  {
    id: "CMD-987654",
    date: "2024-11-28",
    status: "cancelled",
    total: 24000,
    items: [
      { name: "Beurre de karité 1kg", qty: 1, price: 24000, image: "/assets/beurre_de_karite.jpg" }
    ],
    shipping: {
      address: "Abomey, Zou",
      method: "Livraison nationale",
      cost: 3000
    },
    cancelledAt: "2024-11-29",
    cancelReason: "Produit temporairement indisponible"
  }
];

const STATUS_CONFIG = {
  processing: {
    label: "En préparation",
    color: "bg-blue-100 text-blue-800",
    icon: Clock,
    description: "Votre commande est en cours de préparation"
  },
  shipped: {
    label: "Expédiée",
    color: "bg-orange-100 text-orange-800",
    icon: Truck,
    description: "Votre commande a été expédiée"
  },
  delivered: {
    label: "Livrée",
    color: "bg-green-100 text-green-800",
    icon: CheckCircle,
    description: "Votre commande a été livrée"
  },
  cancelled: {
    label: "Annulée",
    color: "bg-red-100 text-red-800",
    icon: AlertCircle,
    description: "Votre commande a été annulée"
  }
};

function HistoriquePage() {
  const { user, isAuthenticated } = useAuth();
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("all");

  if (!isAuthenticated) {
    return (
      <>
        <Header />
        <main className="mx-auto max-w-4xl px-6 py-12">
          <div className="text-center py-16">
            <h1 className="text-2xl font-bold mb-4">Accès non autorisé</h1>
            <p className="text-muted-foreground">Vous devez être connecté pour accéder à votre historique de commandes.</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const filteredOrders = statusFilter === "all" 
    ? MOCK_ORDERS 
    : MOCK_ORDERS.filter(order => order.status === statusFilter);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Historique des commandes</h1>
          <p className="text-muted-foreground">Suivez vos commandes et consultez votre historique d'achats</p>
        </div>

        {/* Filtres */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setStatusFilter("all")}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                statusFilter === "all"
                  ? "bg-[color:var(--benin-green)] text-white"
                  : "bg-muted hover:bg-muted/80"
              }`}
            >
              Toutes ({MOCK_ORDERS.length})
            </button>
            {Object.entries(STATUS_CONFIG).map(([status, config]) => {
              const count = MOCK_ORDERS.filter(order => order.status === status).length;
              return (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                    statusFilter === status
                      ? "bg-[color:var(--benin-green)] text-white"
                      : "bg-muted hover:bg-muted/80"
                  }`}
                >
                  {config.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          /* Empty State */
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-muted rounded-full mb-6">
              <Package className="h-12 w-12 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold mb-4">Aucune commande trouvée</h2>
            <p className="text-muted-foreground mb-8">
              {statusFilter === "all" 
                ? "Vous n'avez pas encore passé de commande."
                : `Aucune commande avec le statut "${STATUS_CONFIG[statusFilter as keyof typeof STATUS_CONFIG]?.label}".`
              }
            </p>
          </div>
        ) : (
          /* Orders List */
          <div className="space-y-6">
            {filteredOrders.map((order) => {
              const statusConfig = STATUS_CONFIG[order.status as keyof typeof STATUS_CONFIG];
              const StatusIcon = statusConfig.icon;
              const isExpanded = selectedOrder === order.id;

              return (
                <div key={order.id} className="bg-card border border-border rounded-2xl overflow-hidden">
                  {/* Order Header */}
                  <div className="p-6 border-b border-border">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div>
                          <h3 className="font-semibold text-lg">Commande {order.id}</h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>Passée le {formatDate(order.date)}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-xl font-bold text-[color:var(--benin-green)] mb-2">
                          {order.total.toLocaleString()},00 FCFA
                        </div>
                        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${statusConfig.color}`}>
                          <StatusIcon className="h-4 w-4" />
                          {statusConfig.label}
                        </div>
                      </div>
                    </div>

                    {/* Status Description */}
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-muted-foreground">{statusConfig.description}</p>
                      
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedOrder(isExpanded ? null : order.id)}
                          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium border border-border rounded-lg hover:bg-secondary transition-colors"
                        >
                          <Eye className="h-4 w-4" />
                          {isExpanded ? "Masquer" : "Détails"}
                        </button>
                        
                        {order.tracking && (
                          <Link 
                            to="/suivi"
                            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-[color:var(--benin-green)] border border-[color:var(--benin-green)]/20 rounded-lg hover:bg-[color:var(--benin-green)]/10 transition-colors"
                          >
                            <Truck className="h-4 w-4" />
                            Suivre
                          </Link>
                        )}
                        
                        {order.status === "processing" && (
                          <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-destructive border border-destructive/20 rounded-lg hover:bg-destructive/10 transition-colors">
                            Annuler
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Order Details (Expandable) */}
                  {isExpanded && (
                    <div className="p-6 bg-muted/20">
                      <div className="grid lg:grid-cols-2 gap-8">
                        {/* Items */}
                        <div>
                          <h4 className="font-semibold mb-4">Articles commandés</h4>
                          <div className="space-y-3">
                            {order.items.map((item, index) => (
                              <div key={index} className="flex gap-3 p-3 bg-background rounded-xl">
                                <img 
                                  src={item.image} 
                                  alt={item.name} 
                                  className="w-12 h-12 rounded-lg object-cover"
                                />
                                <div className="flex-1">
                                  <p className="font-medium text-sm">{item.name}</p>
                                  <p className="text-xs text-muted-foreground">Quantité: {item.qty}</p>
                                </div>
                                <span className="text-sm font-medium">
                                  {(item.price * item.qty).toLocaleString()},00 FCFA
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Shipping & Payment Info */}
                        <div className="space-y-6">
                          {/* Shipping */}
                          <div>
                            <h4 className="font-semibold mb-3 flex items-center gap-2">
                              <MapPin className="h-4 w-4" />
                              Livraison
                            </h4>
                            <div className="bg-background rounded-xl p-4 space-y-2">
                              <p className="text-sm"><strong>Adresse:</strong> {order.shipping.address}</p>
                              <p className="text-sm"><strong>Méthode:</strong> {order.shipping.method}</p>
                              <p className="text-sm"><strong>Frais:</strong> {order.shipping.cost.toLocaleString()},00 FCFA</p>
                              
                              {order.tracking && (
                                <div className="pt-2 border-t border-border">
                                  <p className="text-sm"><strong>Suivi:</strong> {order.tracking}</p>
                                  {order.status === "shipped" && order.estimatedDelivery && (
                                    <p className="text-sm text-muted-foreground">
                                      Livraison estimée: {formatDate(order.estimatedDelivery)}
                                    </p>
                                  )}
                                  {order.status === "delivered" && order.deliveredAt && (
                                    <p className="text-sm text-green-600">
                                      Livrée le {formatDate(order.deliveredAt)}
                                    </p>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Payment Summary */}
                          <div>
                            <h4 className="font-semibold mb-3 flex items-center gap-2">
                              <CreditCard className="h-4 w-4" />
                              Paiement
                            </h4>
                            <div className="bg-background rounded-xl p-4 space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Sous-total</span>
                                <span>{(order.total - order.shipping.cost).toLocaleString()},00 FCFA</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span>Livraison</span>
                                <span>{order.shipping.cost.toLocaleString()},00 FCFA</span>
                              </div>
                              <div className="border-t border-border pt-2">
                                <div className="flex justify-between font-semibold">
                                  <span>Total</span>
                                  <span className="text-[color:var(--benin-green)]">
                                    {order.total.toLocaleString()},00 FCFA
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Cancel Info */}
                          {order.status === "cancelled" && order.cancelReason && (
                            <div>
                              <h4 className="font-semibold mb-3 flex items-center gap-2 text-destructive">
                                <AlertCircle className="h-4 w-4" />
                                Annulation
                              </h4>
                              <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-4">
                                <p className="text-sm"><strong>Date:</strong> {formatDate(order.cancelledAt!)}</p>
                                <p className="text-sm"><strong>Raison:</strong> {order.cancelReason}</p>
                              </div>
                            </div>
                          )}

                          {/* Actions */}
                          <div className="flex gap-2">
                            {order.status === "delivered" && (
                              <button className="flex items-center gap-2 px-4 py-2 bg-[color:var(--benin-green)] text-white rounded-xl text-sm font-medium hover:bg-[color:var(--benin-green)]/90 transition-colors">
                                <RefreshCw className="h-4 w-4" />
                                Recommander
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}