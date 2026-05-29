import { Mail } from "lucide-react";

export function Newsletter() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16">
      <div className="rounded-3xl bg-[color:var(--benin-green)] p-6 text-center text-background sm:p-8 md:p-12">
        <h3 className="font-display text-2xl sm:text-3xl md:text-4xl">5 000 FCFA offerts sur votre premier achat.</h3>
        <p className="mt-2 text-sm text-background/80 sm:text-base">Pour tout achat de 25 000 FCFA ou plus, ou en vous inscrivant à notre newsletter.</p>
        <form className="mx-auto mt-5 flex max-w-lg flex-col gap-2 sm:mt-6 sm:flex-row">
          <div className="relative flex-1">
            <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="email"
              placeholder="Adresse e-mail"
              className="h-12 w-full rounded-xl bg-background pl-11 pr-4 text-sm text-foreground outline-none focus:ring-2 focus:ring-[color:var(--benin-yellow)]"
            />
          </div>
          <button className="h-12 rounded-xl bg-foreground px-5 text-sm font-semibold text-background">S'inscrire</button>
        </form>
      </div>
    </section>
  );
}
