const brands = ["Karité Lab", "Cotonou Wax", "Abomey Art", "Songhaï", "Ouidah Spices", "Kpalimé"];

export function Brands() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <h3 className="mb-6 text-lg font-semibold">Vos vendeurs favoris</h3>
      <div className="overflow-hidden rounded-3xl bg-surface-soft p-6 md:p-10">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl flex justify-center items-center bg-[color:var(--benin-red)]">
            <img
              src="/assets/logo.png"
              alt="Marché de Dantokpa, Cotonou"
              className="h-1/3 w-full object-cover"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {brands.map((b) => (
              <div key={b} className="flex aspect-square flex-col items-center justify-center rounded-2xl bg-background p-3 text-center">
                <div className="benin-flag mb-2 h-8 w-12 rounded-sm" />
                <span className="text-xs font-semibold">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
