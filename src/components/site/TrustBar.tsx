import { ShieldCheck, ListChecks, RotateCcw, Award } from "lucide-react";

const items = [
  { icon: ShieldCheck, label: "Vendeurs béninois vérifiés" },
  { icon: ListChecks, label: "Jusqu'à 100 points de contrôle" },
  { icon: RotateCcw, label: "Retour gratuit sous 30 jours" },
  { icon: Award, label: "12 mois de garantie commerciale" },
];

export function TrustBar() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 text-center">
      <h2 className="font-display text-4xl md:text-6xl">
        Ici, on s'offre le meilleur du Bénin
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
        Moins cher, plus authentique, et toujours soutenu par notre{" "}
        <a className="underline decoration-2 underline-offset-4 hover:text-accent" href="#pacte">
          Pacte Qualité Ahì Tché.
        </a>
      </p>
      <div className="mt-12 grid gap-4 md:grid-cols-4">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center justify-center gap-3 rounded-2xl border border-border bg-card px-4 py-5">
            <Icon className="h-5 w-5 text-accent" />
            <span className="text-sm font-medium">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
