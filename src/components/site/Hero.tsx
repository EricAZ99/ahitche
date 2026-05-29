import { Link } from "@tanstack/react-router";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    tag: "Made in Bénin",
    title: <>Le savoir-faire béninois,<br />livré au monde entier.</>,
    desc: "Artisanat, textile, agroalimentaire, cosmétique : découvrez plus de 250 vendeurs vérifiés et faites-vous livrer partout, en toute sécurité.",
    cta: { label: "Découvrir la marketplace", to: "/marketplace" },
    img: "/assets/savoir_faire.jpg",
  },
  {
    tag: "Artisanat & Textile",
    title: <>Des créations uniques,<br />directement des artisans.</>,
    desc: "Tissus wax, sculptures, bijoux traditionnels : soutenez les artisans béninois en achetant leurs œuvres authentiques.",
    cta: { label: "Explorer l'artisanat", to: "/marketplace" },
    img: "/assets/creation_unique.jpg",
  },
  {
    tag: "Agroalimentaire",
    title: <>Les saveurs du Bénin<br />dans votre assiette.</>,
    desc: "Épices, huiles, céréales et produits transformés : goûtez à l'authenticité béninoise livrée chez vous.",
    cta: { label: "Voir les produits", to: "/marketplace" },
    img: "/assets/saveur_benin.jpg",
  },
];

export function Hero() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 5000 })]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="mx-auto max-w-7xl px-6 pt-6">
      <div className="relative overflow-hidden rounded-3xl bg-foreground text-background">
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex">
            {slides.map((slide, i) => (
              <div key={i} className="min-w-0 flex-[0_0_100%]">
                {/* <img src={slide.bg} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-20" /> */}
                <div className="relative grid gap-8 p-10 md:grid-cols-2 md:p-16">
                  <div className="rise">
                    <div className="flex items-center gap-3 text-sm uppercase tracking-[0.25em] text-background/70">
                      <span className="benin-flag inline-block h-4 w-6 rounded-sm" />
                      {slide.tag}
                    </div>
                    <h1 className="font-display mt-6 text-5xl leading-[1.05] md:text-7xl">
                      {slide.title}
                    </h1>
                    <p className="mt-5 max-w-md text-background/75">{slide.desc}</p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link to={slide.cta.to} className="rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground hover:bg-background/90">
                        {slide.cta.label}
                      </Link>
                      <Link to="/vendeur/inscription" className="rounded-full border border-background/30 px-6 py-3 text-sm font-semibold hover:bg-background/10">
                        Devenir vendeur
                      </Link>
                    </div>
                  </div>
                  <div className="relative hidden md:flex items-center justify-center">
                    <img
                      src={slide.img}
                      alt={slide.tag}
                      className="h-[420px] w-full rounded-2xl object-cover shadow-2xl"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <button
          onClick={scrollPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-background/10 p-2 backdrop-blur hover:bg-background/20"
          aria-label="Précédent"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={scrollNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-background/10 p-2 backdrop-blur hover:bg-background/20"
          aria-label="Suivant"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
