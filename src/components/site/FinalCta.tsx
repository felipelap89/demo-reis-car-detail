import hero from "@/assets/hero-car.jpg";

const WHATSAPP_URL =
  "https://wa.me/?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20uma%20avalia%C3%A7%C3%A3o.";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden border-t border-border/60 py-32">
      <div className="absolute inset-0">
        <img
          src={hero}
          alt=""
          aria-hidden
          loading="lazy"
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/85 to-background" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-10">
        <div className="text-[10px] uppercase tracking-[0.4em] text-gold/80">
          — Reis Car Detail
        </div>
        <h2 className="mx-auto mt-6 max-w-3xl font-display text-4xl leading-[1.05] sm:text-6xl">
          Seu carro merece um cuidado{" "}
          <em className="not-italic text-gradient-gold">à altura</em> do seu valor.
        </h2>
        <p className="mx-auto mt-8 max-w-lg text-base text-muted-foreground">
          Receba uma avaliação personalizada e a recomendação dos tratamentos
          ideais para o seu veículo.
        </p>
        <div className="mt-12">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center justify-center gap-3 rounded-sm bg-gradient-gold px-10 py-5 text-xs uppercase tracking-[0.25em] text-primary-foreground shadow-glow transition hover:brightness-110"
          >
            Solicitar avaliação
            <span aria-hidden className="transition group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
