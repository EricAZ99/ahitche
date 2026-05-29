const brands = [
  { name: "Gounou", image: "/assets/gounou.png" },
  { name: "Vlisco", image: "/assets/vlisco.jpg" },
  { name: "Uniwax", image: "/assets/uniwax.jpg" },
  { name: "Songhaï", image: "/assets/epices_cafe.jpg" },
  { name: "Ouidah Spices", image: "/assets/Ouidah_Spices.jpg" },
  { name: "Kpalimé", image: "/assets/Kpalime.jpg" },
];

export function Brands() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
      <h3 className="mb-4 text-lg font-semibold sm:mb-6">Vos vendeurs favoris</h3>
      <div className="overflow-hidden rounded-3xl bg-surface-soft p-4 sm:p-6 md:p-10">
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl flex justify-center items-center bg-[color:var(--benin-red)]">
            <img src="/assets/logo.png" alt="Marché de Dantokpa, Cotonou" className="h-1/3 w-full object-cover" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
            {brands.map((b) => (
              <div key={b.name} className="flex aspect-square flex-col items-center justify-center overflow-hidden rounded-xl sm:rounded-2xl bg-background">
                <div className="relative h-full w-full overflow-hidden">
                  <img src={b.image} alt={b.name} className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
                  <div className="absolute bottom-0 inset-x-0 bg-foreground/60 py-3 md:py-1 text-center">
                    <span className="text-[15px] font-semibold text-background sm:text-xs">{b.name}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
