import { User, Settings, LogOut, LogIn, History } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useState, useRef, useEffect } from "react";
import { Link } from "@tanstack/react-router";

export function ProfileMenu() {
  const { user, isAuthenticated, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Fermer le menu en cliquant à l'extérieur
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Fermer avec Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  return (
    <>
      <div className="relative" ref={menuRef}>
        <button 
          aria-label="Compte" 
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-full border border-border p-2 hover:bg-secondary transition-colors"
        >
          <User className="h-4 w-4" />
        </button>

        {isOpen && (
          <div className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-border bg-background shadow-lg z-50">
            {isAuthenticated ? (
              <>
                {/* Utilisateur connecté */}
                <div className="px-4 py-3 border-b border-border">
                  <p className="text-sm font-medium text-foreground">{user?.name}</p>
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                </div>
                
                <div className="py-1">
                  <Link 
                    to="/profil"
                    onClick={() => setIsOpen(false)}
                    className="flex w-full items-center gap-3 px-4 py-2 text-sm text-foreground hover:bg-secondary transition-colors"
                  >
                    <User className="h-4 w-4" />
                    Profil
                  </Link>
                  
                  <Link 
                    to="/historique"
                    onClick={() => setIsOpen(false)}
                    className="flex w-full items-center gap-3 px-4 py-2 text-sm text-foreground hover:bg-secondary transition-colors"
                  >
                    <History className="h-4 w-4" />
                    Historique
                  </Link>
                  
                  <Link
                    to="/profil"
                    onClick={() => setIsOpen(false)}
                    className="flex w-full items-center gap-3 px-4 py-2 text-sm text-foreground hover:bg-secondary transition-colors"
                  >
                    <Settings className="h-4 w-4" />
                    Paramètres
                  </Link>
                  
                  <div className="border-t border-border my-1" />
                  
                  <button 
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 px-4 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    Déconnexion
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* Utilisateur non connecté */}
                <div className="py-1">
                  <Link 
                    to="/connexion"
                    onClick={() => setIsOpen(false)}
                    className="flex w-full items-center gap-3 px-4 py-3 text-sm font-medium text-[color:var(--benin-green)] hover:bg-[color:var(--benin-green)]/10 transition-colors"
                  >
                    <LogIn className="h-4 w-4" />
                    Connectez-vous
                  </Link>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
}