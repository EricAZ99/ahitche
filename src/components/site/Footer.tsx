const cols = [
  { title: "À propos", links: ["L'équipe", "Notre impact", "Presse", "On recrute"] },
  { title: "Besoin d'aide", links: ["Contactez-nous", "Aide & assistance", "Livraison", "Retours & remboursements"] },
  { title: "Services", links: ["Devenir vendeur", "Logistique premium", "Ahì Tché Pro", "Parrainage"] },
  { title: "Ressources", links: ["Le Mag", "Comparer", "Idées cadeaux", "Black Friday"] },
  { title: "La loi & l'ordre", links: ["CGU", "CGV", "Cookies", "Mentions légales"] },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-14 grid-cols-2 md:grid-cols-6">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2">
            <img src="/assets/logo-removebg-preview.png" alt="Ahì Tché" className="h-6 w-auto" />
          </div>
          <p className="mt-3 text-sm text-muted-foreground">La marketplace qui valorise le savoir-faire béninois.</p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="text-sm font-semibold">{c.title}</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {c.links.map((l) => (
                <li key={l}><a href="#" className="hover:text-accent">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-muted-foreground sm:px-6 sm:py-5 md:flex-row md:items-center md:justify-between">
          <span>© 2026 Ahì Tché — Cotonou, Bénin 🇧🇯</span>
          <span className="leading-relaxed">MTN MoMo · Moov · Orange Money · Visa · Mastercard · PayPal</span>
        </div>
      </div>
    </footer>
  );
}
