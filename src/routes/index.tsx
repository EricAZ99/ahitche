import { createFileRoute } from "@tanstack/react-router";
import { Splash } from "@/components/Splash";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { TrustBar } from "@/components/site/TrustBar";
import { Categories } from "@/components/site/Categories";
import { Offers } from "@/components/site/Offers";
import { Bestsellers } from "@/components/site/Bestsellers";
import { Brands } from "@/components/site/Brands";
import { Resell } from "@/components/site/Resell";
import { Newsletter } from "@/components/site/Newsletter";
import { Reviews } from "@/components/site/Reviews";
import { Faq } from "@/components/site/Faq";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ahì Tché — La marketplace des produits béninois" },
      { name: "description", content: "Achetez et vendez les meilleurs produits du Bénin : artisanat, textile wax, agroalimentaire, cosmétique. Vendeurs vérifiés, livraison suivie partout dans le monde." },
      { property: "og:title", content: "Ahì Tché — La marketplace des produits béninois" },
      { property: "og:description", content: "Marketplace multi-vendeurs dédiée aux produits béninois." },
    ],
    links: [
      { rel: "icon", type: "image/png", href: "/assets/logo-removebg-preview.png" },
      { rel: "apple-touch-icon", href: "/assets/logo-removebg-preview.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Inter:wght@400;500;600;700&display=swap" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Splash />
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main>
          <Hero />
          <TrustBar />
          <Categories />
          <Offers />
          <Bestsellers />
          <Brands />
          <Resell />
          <Newsletter />
          <Reviews />
          <Faq />
        </main>
        <Footer />
      </div>
    </>
  );
}
