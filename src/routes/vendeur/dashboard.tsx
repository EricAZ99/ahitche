import { createFileRoute, Link } from "@tanstack/react-router";
import { useVendor } from "@/lib/vendor";
import { useState } from "react";
import { 
  Package, 
  ShoppingCart, 
  TrendingUp, 
  DollarSign, 
  Plus,
  Eye,
  Edit,
  Trash2,
  Star,
  Users,
  Calendar,
  BarChart3,
  Settings,
  LogOut,
  ArrowLeft,
  Upload,
  X
} from "lucide-react";

export const Route = createFileRoute("/vendeur/dashboard")({
  component: VendeurDashboard,
});

function VendeurDashboard() {
  const { vendor, isAuthenticated, products, orders, logout, updateProduct, deleteProduct, addProduct } = useVendor();
  const [activeTab, setActiveTab] = useState("overview");
  const [productForm, setProductForm] = useState({
    name: "",
    description: "",
    price: "",
    originalPrice: "",
    stock: "",
    category: "",
    images: [] as string[]
  });

  if (!isAuthenticated || !vendor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Accès non autorisé</h1>
          <Link to="/vendeur/connexion" className="text-[color:var(--benin-green)] hover:underline">
            Se connecter
          </Link>
        </div>
      </div>
    );
  }

  const stats = {
    totalProducts: products.length,
    activeProducts: products.filter(p => p.status === "active").length,
    totalOrders: orders.length,
    pendingOrders: orders.filter(o => o.status === "pending").length,
    totalRevenue: orders.reduce((sum, order) => sum + order.total, 0),
    monthlyRevenue: orders.filter(o => new Date(o.createdAt).getMonth() === new Date().getMonth()).reduce((sum, order) => sum + order.total, 0)
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-card border border-border rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Package className="h-6 w-6 text-blue-600" />
            </div>
            <span className="text-2xl font-bold">{stats.totalProducts}</span>
          </div>
          <h3 className="font-semibold mb-1">Produits</h3>
          <p className="text-sm text-muted-foreground">{stats.activeProducts} actifs</p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <ShoppingCart className="h-6 w-6 text-orange-600" />
            </div>
            <span className="text-2xl font-bold">{stats.totalOrders}</span>
          </div>
          <h3 className="font-semibold mb-1">Commandes</h3>
          <p className="text-sm text-muted-foreground">{stats.pendingOrders} en attente</p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
            <span className="text-2xl font-bold">{(stats.totalRevenue / 1000).toFixed(0)}k</span>
          </div>
          <h3 className="font-semibold mb-1">Chiffre d'affaires</h3>
          <p className="text-sm text-muted-foreground">Total FCFA</p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <Star className="h-6 w-6 text-purple-600" />
            </div>
            <span className="text-2xl font-bold">{vendor.rating}</span>
          </div>
          <h3 className="font-semibold mb-1">Note moyenne</h3>
          <p className="text-sm text-muted-foreground">Sur 5 étoiles</p>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Commandes récentes</h2>
          <button 
            onClick={() => setActiveTab("orders")}
            className="text-sm text-[color:var(--benin-green)] hover:underline"
          >
            Voir tout
          </button>
        </div>
        
        <div className="space-y-4">
          {orders.slice(0, 3).map((order) => (
            <div key={order.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-xl">
              <div>
                <p className="font-medium">Commande {order.id}</p>
                <p className="text-sm text-muted-foreground">{order.customerName}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">{order.total.toLocaleString()} FCFA</p>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  order.status === "delivered" ? "bg-green-100 text-green-800" :
                  order.status === "confirmed" ? "bg-blue-100 text-blue-800" :
                  "bg-orange-100 text-orange-800"
                }`}>
                  {order.status === "delivered" ? "Livrée" :
                   order.status === "confirmed" ? "Confirmée" : "En attente"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Mes produits</h2>
        <button 
          onClick={() => setActiveTab("add-product")}
          className="flex items-center gap-2 bg-[color:var(--benin-green)] text-white px-4 py-2 rounded-xl hover:bg-[color:var(--benin-green)]/90 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Ajouter un produit
        </button>
      </div>

      <div className="grid gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-card border border-border rounded-2xl p-6">
            <div className="flex gap-4">
              <img 
                src={product.images[0]} 
                alt={product.name}
                className="w-20 h-20 rounded-xl object-cover"
              />
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-lg">{product.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => deleteProduct(product.id)}
                      className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-[color:var(--benin-green)]">
                      {product.price.toLocaleString()} FCFA
                    </span>
                    <span className="text-sm text-muted-foreground">
                      Stock: {product.stock}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      product.status === "active" ? "bg-green-100 text-green-800" :
                      product.status === "out_of_stock" ? "bg-red-100 text-red-800" :
                      "bg-gray-100 text-gray-800"
                    }`}>
                      {product.status === "active" ? "Actif" :
                       product.status === "out_of_stock" ? "Rupture" : "Inactif"}
                    </span>
                  </div>
                  
                  <button
                    onClick={() => updateProduct(product.id, { 
                      status: product.status === "active" ? "inactive" : "active" 
                    })}
                    className="text-sm text-[color:var(--benin-green)] hover:underline"
                  >
                    {product.status === "active" ? "Désactiver" : "Activer"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderOrders = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Commandes</h2>
      
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold">Commande {order.id}</h3>
                <p className="text-sm text-muted-foreground">
                  {new Date(order.createdAt).toLocaleDateString('fr-FR')}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg">{order.total.toLocaleString()} FCFA</p>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  order.status === "delivered" ? "bg-green-100 text-green-800" :
                  order.status === "confirmed" ? "bg-blue-100 text-blue-800" :
                  "bg-orange-100 text-orange-800"
                }`}>
                  {order.status === "delivered" ? "Livrée" :
                   order.status === "confirmed" ? "Confirmée" : "En attente"}
                </span>
              </div>
            </div>
            
            <div className="space-y-2 mb-4">
              <p className="text-sm"><strong>Client:</strong> {order.customerName}</p>
              <p className="text-sm"><strong>Email:</strong> {order.customerEmail}</p>
              <p className="text-sm"><strong>Adresse:</strong> {order.shippingAddress}</p>
            </div>
            
            <div className="space-y-2">
              {order.items.map((item, index) => (
                <div key={index} className="flex justify-between text-sm">
                  <span>{item.productName} x{item.quantity}</span>
                  <span>{(item.price * item.quantity).toLocaleString()} FCFA</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const handleSubmitProduct = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!productForm.name || !productForm.price || !productForm.stock || !productForm.category) {
      alert("Veuillez remplir tous les champs obligatoires");
      return;
    }

    addProduct({
      name: productForm.name,
      description: productForm.description,
      price: parseInt(productForm.price),
      originalPrice: productForm.originalPrice ? parseInt(productForm.originalPrice) : parseInt(productForm.price),
      stock: parseInt(productForm.stock),
      category: productForm.category,
      images: productForm.images.length > 0 ? productForm.images : ["/assets/placeholder.jpg"],
      status: "active"
    });

    // Reset form
    setProductForm({
      name: "",
      description: "",
      price: "",
      originalPrice: "",
      stock: "",
      category: "",
      images: []
    });

    setActiveTab("products");
  };

  const addImageUrl = () => {
    const url = prompt("Entrez l'URL de l'image:");
    if (url) {
      setProductForm(prev => ({
        ...prev,
        images: [...prev.images, url]
      }));
    }
  };

  const removeImage = (index: number) => {
    setProductForm(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const renderAddProduct = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setActiveTab("products")}
          className="p-2 hover:bg-secondary rounded-lg transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <h2 className="text-2xl font-bold">Ajouter un produit</h2>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6">
        <form onSubmit={handleSubmitProduct} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Nom du produit *</label>
              <input
                type="text"
                value={productForm.name}
                onChange={(e) => setProductForm(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[color:var(--benin-green)]"
                placeholder="Ex: Pagne Wax Premium"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Catégorie *</label>
              <select
                value={productForm.category}
                onChange={(e) => setProductForm(prev => ({ ...prev, category: e.target.value }))}
                className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[color:var(--benin-green)]"
                required
              >
                <option value="">Sélectionner une catégorie</option>
                <option value="textile">Textile</option>
                <option value="cosmetique">Cosmétique</option>
                <option value="artisanat">Artisanat</option>
                <option value="alimentaire">Alimentaire</option>
                <option value="bijoux">Bijoux</option>
                <option value="decoration">Décoration</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              value={productForm.description}
              onChange={(e) => setProductForm(prev => ({ ...prev, description: e.target.value }))}
              className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[color:var(--benin-green)] h-24 resize-none"
              placeholder="Décrivez votre produit..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Prix de vente (FCFA) *</label>
              <input
                type="number"
                value={productForm.price}
                onChange={(e) => setProductForm(prev => ({ ...prev, price: e.target.value }))}
                className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[color:var(--benin-green)]"
                placeholder="25000"
                min="0"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Prix original (FCFA)</label>
              <input
                type="number"
                value={productForm.originalPrice}
                onChange={(e) => setProductForm(prev => ({ ...prev, originalPrice: e.target.value }))}
                className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[color:var(--benin-green)]"
                placeholder="30000"
                min="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Stock *</label>
              <input
                type="number"
                value={productForm.stock}
                onChange={(e) => setProductForm(prev => ({ ...prev, stock: e.target.value }))}
                className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-[color:var(--benin-green)]"
                placeholder="10"
                min="0"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Images du produit</label>
            <div className="space-y-4">
              {productForm.images.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {productForm.images.map((image, index) => (
                    <div key={index} className="relative">
                      <img
                        src={image}
                        alt={`Produit ${index + 1}`}
                        className="w-full h-24 object-cover rounded-lg border border-border"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              
              <button
                type="button"
                onClick={addImageUrl}
                className="flex items-center gap-2 px-4 py-3 border border-dashed border-border rounded-xl hover:bg-secondary transition-colors"
              >
                <Upload className="h-4 w-4" />
                Ajouter une image (URL)
              </button>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={() => setActiveTab("products")}
              className="px-6 py-3 border border-border rounded-xl hover:bg-secondary transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-[color:var(--benin-green)] text-white rounded-xl hover:bg-[color:var(--benin-green)]/90 transition-colors"
            >
              Créer le produit
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/" className="flex items-center gap-2">
                <img 
                  src="/assets/logo-removebg-preview.png" 
                  alt="Ahì Tché" 
                  className="h-6 w-auto"
                />
              </Link>
              <span className="text-muted-foreground">•</span>
              <span className="font-medium">Espace vendeur</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-medium">{vendor.name}</p>
                <p className="text-sm text-muted-foreground">{vendor.businessName}</p>
              </div>
              <button 
                onClick={logout}
                className="p-2 hover:bg-secondary rounded-lg transition-colors"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="w-64 shrink-0">
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab("overview")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors ${
                  activeTab === "overview" ? "bg-[color:var(--benin-green)] text-white" : "hover:bg-secondary"
                }`}
              >
                <BarChart3 className="h-4 w-4" />
                Vue d'ensemble
              </button>
              
              <button
                onClick={() => setActiveTab("products")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors ${
                  activeTab === "products" ? "bg-[color:var(--benin-green)] text-white" : "hover:bg-secondary"
                }`}
              >
                <Package className="h-4 w-4" />
                Produits
              </button>
              
              <button
                onClick={() => setActiveTab("orders")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors ${
                  activeTab === "orders" ? "bg-[color:var(--benin-green)] text-white" : "hover:bg-secondary"
                }`}
              >
                <ShoppingCart className="h-4 w-4" />
                Commandes
              </button>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {activeTab === "overview" && renderOverview()}
            {activeTab === "products" && renderProducts()}
            {activeTab === "add-product" && renderAddProduct()}
            {activeTab === "orders" && renderOrders()}
          </div>
        </div>
      </div>
    </div>
  );
}