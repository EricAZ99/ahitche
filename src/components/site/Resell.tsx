import { Award, Wallet, Truck } from "lucide-react";

export function Resell() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="grid gap-6 rounded-3xl bg-[color:var(--benin-yellow)] p-6 sm:p-8 md:grid-cols-2 md:gap-8 md:p-12">
        <div>
          <h3 className="font-display text-3xl leading-tight sm:text-4xl md:text-5xl">
            Devenez vendeur sur Ahì Tché, sans frais d'entrée.
          </h3>
          <p className="mt-3 max-w-md text-sm text-foreground/80 sm:text-base">
            Touchez plus de 17 millions de clients à travers l'Afrique et le monde. On s'occupe du paiement et de la logistique.
          </p>
          <button className="mt-5 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background hover:bg-foreground/90 sm:mt-6">
            En savoir plus sur la revente
          </button>
        </div>
        <div className="space-y-3 self-center rounded-2xl bg-background p-4 sm:p-5">
          {[
            { icon: Award, t: "Meilleure offre parmi plus de 250 vendeurs" },
            { icon: Wallet, t: "Paiement rapide (Mobile Money, PayPal, CB)" },
            { icon: Truck, t: "Expédition gratuite et assurée" },
          ].map(({ icon: Icon, t }) => (
            <div key={t} className="flex items-center gap-3 rounded-xl bg-surface-soft p-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-foreground text-background"><Icon className="h-4 w-4" /></span>
              <span className="text-sm font-medium">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
