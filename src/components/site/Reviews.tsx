const reviews = [
  { name: "Aïcha B.", product: "Pagne Wax 6 yards", text: "Tissu épais, couleurs éclatantes — exactement ce que je cherchais pour ma boutique à Paris." },
  { name: "Koffi M.", product: "Beurre de karité 1kg", text: "Pur et parfumé. Livraison rapide depuis Cotonou jusqu'à Lomé en 4 jours." },
  { name: "Lucie D.", product: "Masque Guèlèdè", text: "Pièce magnifique, emballage soigné. Le vendeur m'a même envoyé un certificat d'origine." },
  { name: "Ibrahim S.", product: "Café d'Agonlin 250g", text: "Goût rond, peu d'amertume. Je commande tous les mois maintenant." },
];

export function Reviews() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-20">
      <h3 className="mb-6 text-lg font-semibold">17 000 clients parlent de nous</h3>
      <div className="grid gap-4 md:grid-cols-4">
        {reviews.map((r) => (
          <article key={r.name} className="flex flex-col rounded-2xl bg-foreground p-5 text-background">
            <span className="inline-flex w-fit rounded-md bg-background px-2 py-0.5 text-xs font-semibold text-foreground">{r.name}</span>
            <div className="benin-flag my-4 h-32 rounded-xl opacity-90" />
            <p className="text-sm">{r.text}</p>
            <div className="mt-4 border-t border-background/15 pt-3 text-xs text-background/70">
              ★ ★ ★ ★ ★ 5/5 — <span className="text-background/90">{r.product}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
