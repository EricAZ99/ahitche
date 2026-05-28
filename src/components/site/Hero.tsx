import { Link } from "@tanstack/react-router";

export function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-6">
      <div className="relative overflow-hidden rounded-3xl bg-foreground text-background">
        <div
          aria-hidden
          className="benin-flag absolute inset-0 opacity-15"
        />
        <div className="relative grid gap-8 p-10 md:grid-cols-2 md:p-16">
          <div className="rise">
            <div className="flex items-center gap-3 text-sm uppercase tracking-[0.25em] text-background/70">
              <span className="benin-flag inline-block h-4 w-6 rounded-sm" />
              Made in Bénin
            </div>
            <h1 className="font-display mt-6 text-5xl leading-[1.05] md:text-7xl">
              Le savoir-faire béninois,<br />
              livré au monde entier.
            </h1>
            <p className="mt-5 max-w-md text-background/75">
              Artisanat, textile, agroalimentaire, cosmétique : découvrez plus de 250 vendeurs vérifiés et faites-vous livrer partout, en toute sécurité.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/marketplace" className="rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground hover:bg-background/90">
                Découvrir la marketplace
              </Link>
              <Link to="/vendeur/inscription" className="rounded-full border border-background/30 px-6 py-3 text-sm font-semibold hover:bg-background/10">
                Devenir vendeur
              </Link>
            </div>
          </div>
          <div className="relative hidden md:block">
            <div className="absolute -right-10 -top-10 h-[420px] w-[420px] rounded-full bg-[color:var(--benin-yellow)]/30 blur-3xl" />
            <div className="absolute bottom-0 left-10 h-[260px] w-[260px] rounded-full bg-[color:var(--benin-green)]/40 blur-3xl" />
            <div className="relative grid h-full grid-cols-2 gap-4">
              <div className="benin-flag flag-wave h-56 self-end rounded-2xl shadow-2xl" />
              <div className="rounded-2xl bg-[color:var(--benin-yellow)] p-6 text-foreground">
                <p className="font-display text-3xl leading-tight">800€ max</p>
                <p className="mt-1 text-xs uppercase tracking-widest">de revente garantie</p>
              </div>
              <div className="col-span-2 rounded-2xl bg-background/10 p-6 backdrop-blur">
                <p className="text-xs uppercase tracking-widest text-background/60">Livraison logistique</p>
                <p className="mt-2 font-display text-2xl">Suivi en temps réel jusqu'à votre porte</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
