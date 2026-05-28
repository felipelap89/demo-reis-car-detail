const items = [
  {
    n: "01",
    title: "Proteção de pintura",
    body: "Camadas técnicas que blindam a pintura contra micro-riscos, raios UV e agressões do dia a dia.",
  },
  {
    n: "02",
    title: "Acabamento premium",
    body: "Refinamento em cada detalhe: brilho profundo, textura uniforme e superfícies impecáveis.",
  },
  {
    n: "03",
    title: "Atendimento especializado",
    body: "Avaliação individual de cada veículo, com recomendação técnica e execução por agendamento.",
  },
];

export function Differentials() {
  return (
    <section id="diferenciais" className="relative border-y border-border/60 bg-surface/40 py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-20 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.4em] text-gold/80">
              — Diferenciais
            </div>
            <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
              Uma boutique de estética automotiva, não um lava-rápido.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Cada veículo recebe avaliação técnica antes da execução, garantindo o
            tratamento certo para a pintura, o uso e o tempo de vida desejado.
          </p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-sm border border-border/60 bg-border/60 md:grid-cols-3">
          {items.map((it) => (
            <article
              key={it.n}
              className="group relative bg-background/60 p-10 transition hover:bg-surface-2"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-3xl text-gold/80">{it.n}</span>
                <span className="h-px w-12 bg-gold/40 transition group-hover:w-20" />
              </div>
              <h3 className="mt-10 font-display text-2xl">{it.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {it.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
