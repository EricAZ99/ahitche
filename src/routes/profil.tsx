import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useAuth } from "@/lib/auth";
import { useState } from "react";
import { User, Mail, Phone, MapPin, Calendar, Edit3, Save, X, Camera } from "lucide-react";

export const Route = createFileRoute("/profil")({
  component: ProfilPage,
});

function ProfilPage() {
  const { user, login } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: "",
    birthDate: "",
    bio: ""
  });

  if (!user) {
    return (
      <>
        <Header />
        <main className="mx-auto max-w-4xl px-6 py-12">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Accès non autorisé</h1>
            <p className="text-muted-foreground">Vous devez être connecté pour accéder à cette page.</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const handleSave = () => {
    // Mise à jour des informations utilisateur
    const updatedUser = {
      ...user,
      name: formData.name,
      email: formData.email
    };
    login(updatedUser);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || "",
      email: user?.email || "",
      phone: "",
      address: "",
      birthDate: "",
      bio: ""
    });
    setIsEditing(false);
  };

  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Mon Profil</h1>
          <p className="text-muted-foreground">Gérez vos informations personnelles et vos préférences</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-2xl p-6 sticky top-6">
              {/* Avatar */}
              <div className="text-center mb-6">
                <div className="relative inline-block">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[color:var(--benin-green)] to-[color:var(--benin-green)]/70 flex items-center justify-center text-white text-2xl font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <button className="absolute bottom-0 right-0 w-8 h-8 bg-background border border-border rounded-full flex items-center justify-center hover:bg-secondary transition-colors">
                    <Camera className="h-4 w-4" />
                  </button>
                </div>
                <h2 className="text-xl font-semibold mt-4">{user.name}</h2>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>

              {/* Stats */}
              <div className="space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Membre depuis</span>
                  <span className="text-sm font-medium">Déc 2024</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Commandes</span>
                  <span className="text-sm font-medium">0</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-muted-foreground">Statut</span>
                  <span className="text-xs bg-[color:var(--benin-green)]/10 text-[color:var(--benin-green)] px-2 py-1 rounded-full font-medium">
                    Actif
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Informations personnelles */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Informations personnelles</h3>
                {!isEditing ? (
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-[color:var(--benin-green)] hover:bg-[color:var(--benin-green)]/10 rounded-xl transition-colors"
                  >
                    <Edit3 className="h-4 w-4" />
                    Modifier
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button 
                      onClick={handleSave}
                      className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-[color:var(--benin-green)] text-white rounded-xl hover:bg-[color:var(--benin-green)]/90 transition-colors"
                    >
                      <Save className="h-4 w-4" />
                      Sauvegarder
                    </button>
                    <button 
                      onClick={handleCancel}
                      className="flex items-center gap-2 px-4 py-2 text-sm font-medium border border-border rounded-xl hover:bg-secondary transition-colors"
                    >
                      <X className="h-4 w-4" />
                      Annuler
                    </button>
                  </div>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-foreground">Nom complet</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      disabled={!isEditing}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-border focus:border-[color:var(--benin-green)] focus:outline-none disabled:bg-muted disabled:cursor-not-allowed transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-foreground">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      disabled={!isEditing}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-border focus:border-[color:var(--benin-green)] focus:outline-none disabled:bg-muted disabled:cursor-not-allowed transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-foreground">Téléphone</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      disabled={!isEditing}
                      placeholder="+229 XX XX XX XX"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-border focus:border-[color:var(--benin-green)] focus:outline-none disabled:bg-muted disabled:cursor-not-allowed transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-foreground">Date de naissance</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="date"
                      value={formData.birthDate}
                      onChange={(e) => setFormData(prev => ({ ...prev, birthDate: e.target.value }))}
                      disabled={!isEditing}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-border focus:border-[color:var(--benin-green)] focus:outline-none disabled:bg-muted disabled:cursor-not-allowed transition-colors"
                    />
                  </div>
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label className="block text-sm font-medium text-foreground">Adresse</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                      disabled={!isEditing}
                      placeholder="Votre adresse complète"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-border focus:border-[color:var(--benin-green)] focus:outline-none disabled:bg-muted disabled:cursor-not-allowed transition-colors"
                    />
                  </div>
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label className="block text-sm font-medium text-foreground">Bio</label>
                  <textarea
                    value={formData.bio}
                    onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                    disabled={!isEditing}
                    placeholder="Parlez-nous de vous..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-border focus:border-[color:var(--benin-green)] focus:outline-none disabled:bg-muted disabled:cursor-not-allowed resize-none transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Préférences */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-6">Préférences</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <div>
                    <p className="font-medium">Notifications par email</p>
                    <p className="text-sm text-muted-foreground">Recevoir les notifications de commandes</p>
                  </div>
                  <input type="checkbox" className="rounded border-border" defaultChecked />
                </div>

                <div className="flex items-center justify-between py-3 border-b border-border">
                  <div>
                    <p className="font-medium">Newsletter</p>
                    <p className="text-sm text-muted-foreground">Recevoir les offres et nouveautés</p>
                  </div>
                  <input type="checkbox" className="rounded border-border" />
                </div>

                <div className="flex items-center justify-between py-3">
                  <div>
                    <p className="font-medium">Profil public</p>
                    <p className="text-sm text-muted-foreground">Permettre aux autres de voir votre profil</p>
                  </div>
                  <input type="checkbox" className="rounded border-border" />
                </div>
              </div>
            </div>

            {/* Actions dangereuses */}
            <div className="bg-card border border-destructive/20 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-destructive mb-4">Zone de danger</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Ces actions sont irréversibles. Procédez avec prudence.
              </p>
              
              <div className="space-y-3">
                <button className="w-full sm:w-auto px-4 py-2 text-sm font-medium border border-destructive/20 text-destructive rounded-xl hover:bg-destructive/10 transition-colors">
                  Supprimer mon compte
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}