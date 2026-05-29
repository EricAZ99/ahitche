import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  { q: "Comment Ahì Tché vérifie-t-elle ses vendeurs béninois ?", a: "Chaque vendeur passe par une vérification d'identité, de localisation et un audit qualité de ses 10 premières expéditions." },
  { q: "Quels moyens de paiement sont acceptés ?", a: "MTN Mobile Money, Moov Money, Orange Money, Celtiis, cartes bancaires, PayPal et paiement à la livraison à Cotonou." },
  { q: "Comment sont calculés les frais de livraison ?", a: "Automatiquement, en fonction du poids, des dimensions et de la destination, dès que vous ajoutez un produit au panier." },
  { q: "Que se passe-t-il en cas de rupture de stock ?", a: "Les quantités sont mises à jour en temps réel : vous voyez le stock restant avant de valider, et la commande n'est confirmée qu'une fois le stock réservé." },
];

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6 sm:py-20">
      <h3 className="font-display text-2xl sm:text-3xl md:text-4xl">Les 4 questions qu'on nous pose le plus souvent.</h3>
      <div className="mt-8 divide-y divide-border text-left sm:mt-10">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <button
              key={f.q}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full flex-col py-4 text-left sm:py-5"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold sm:text-base">{f.q}</span>
                <ChevronDown className={`h-5 w-5 shrink-0 transition ${isOpen ? "rotate-180" : ""}`} />
              </div>
              {isOpen && <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>}
            </button>
          );
        })}
      </div>
    </section>
  );
}
