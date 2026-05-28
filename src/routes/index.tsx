import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Differentials } from "@/components/site/Differentials";
import { Services } from "@/components/site/Services";
import { WhyProtect } from "@/components/site/WhyProtect";
import { Gallery } from "@/components/site/Gallery";
import { Process } from "@/components/site/Process";
import { Location } from "@/components/site/Location";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Reis Car Detail — Estética automotiva premium (demo)" },
      {
        name: "description",
        content:
          "Proposta visual demonstrativa: PPF, vitrificação, polimento técnico e detailing premium em São Luís — MA.",
      },
      { property: "og:title", content: "Reis Car Detail — Demo visual" },
      {
        property: "og:description",
        content:
          "Proteção premium e acabamento de alto padrão para o seu veículo.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div
        className="pointer-events-none fixed left-0 top-0 z-50 w-full bg-gradient-gold/0"
        aria-hidden
      />
      <div className="sr-only">
        Esta é uma página demonstrativa não oficial, criada apenas como proposta
        visual.
      </div>

      <div className="fixed top-0 z-[60] w-full bg-background/90 py-1.5 text-center text-[10px] uppercase tracking-[0.3em] text-gold/80 backdrop-blur-md">
        Demo visual não oficial
      </div>

      <div className="pt-7">
        <Nav />
        <main>
          <Hero />
          <Differentials />
          <Services />
          <WhyProtect />
          <Gallery />
          <Process />
          <Location />
          <FinalCta />
        </main>
        <Footer />
      </div>
    </div>
  );
}
