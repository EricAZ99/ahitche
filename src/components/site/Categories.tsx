const cats = [
  { name: "Bons plans", image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=600&q=80" },
  { name: "Tissus & Wax", image: "/assets/pagne.jpg" },
  { name: "Sculptures", image: "/assets/Statuette_Bochio_sculptée.jpg" },
  { name: "Bijoux", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80" },
  { name: "Épices & Café", image: "/assets/epices_cafe.jpg" },
  { name: "Beurre de karité", image: "/assets/beurre_de_karite.jpg" },
  { name: "Paniers & Vannerie", image: "/assets/panier_vanniers.jpg" },
  { name: "Décoration", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80" },
];

export function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-16">
      <h3 className="mb-6 text-lg font-semibold">Nos meilleures ventes</h3>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {cats.map((c) => (
          <button
            key={c.name}
            className="group relative aspect-square overflow-hidden rounded-3xl text-left transition hover:scale-[1.02] hover:shadow-lg"
          >
            <img
              src={c.image}
              alt={c.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4 font-semibold text-white">{c.name}</div>
          </button>
        ))}
      </div>
    </section>
  );
}
