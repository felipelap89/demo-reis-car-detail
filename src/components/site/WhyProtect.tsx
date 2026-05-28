import paint from "@/assets/paint-closeup.jpg";

const points = [
  "Preserva o valor de revenda do veículo ao longo do tempo.",
  "Realça brilho, profundidade e uniformidade do acabamento.",
  "Reduz o desgaste natural da pintura e marcas de uso.",
  "Facilita a manutenção, a limpeza e o cuidado no dia a dia.",
  "Protege contra agressões: poeira, resinas, sol e contaminantes.",
];

export function WhyProtect() {
  return (
    <section className="relative border-y border-border/60 bg-surface/30 py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-10">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <img
              src={paint}
              alt="Detalhe de pintura brilhante"
              width={1280}
              height={1280}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          </div>
          <div className="absolute -right-4 -top-4 hidden border border-gold/40 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-gold sm:block">
            Detail · 2026
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <div className="text-[10px] uppercase tracking-[0.4em] text-gold/80">
            — Educação
          </div>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            Por que proteger seu veículo?
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Um carro bem cuidado é um patrimônio mantido. A estética automotiva
            premium não é luxo — é uma forma técnica de prolongar a vida útil da
            pintura e elevar a experiência de dirigir.
          </p>

          <ul className="mt-10 space-y-5">
            {points.map((p, i) => (
              <li key={i} className="flex items-start gap-5">
                <span className="mt-1 font-display text-sm text-gold">
                  0{i + 1}
                </span>
                <span className="border-b border-border/40 pb-5 text-sm leading-relaxed text-foreground/90">
                  {p}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
