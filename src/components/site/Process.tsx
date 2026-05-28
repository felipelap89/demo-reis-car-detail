const steps = [
  {
    n: "01",
    title: "Avaliação do veículo",
    body: "Inspeção visual e técnica para identificar o estado da pintura, do interior e dos pontos críticos.",
  },
  {
    n: "02",
    title: "Recomendação ideal",
    body: "Indicação dos tratamentos mais adequados ao uso, ao tipo de pintura e ao resultado desejado.",
  },
  {
    n: "03",
    title: "Execução técnica",
    body: "Aplicação por etapas em ambiente controlado, com produtos profissionais e protocolo definido.",
  },
  {
    n: "04",
    title: "Entrega revisada",
    body: "Conferência final de acabamento e orientação para manutenção e cuidados pós-tratamento.",
  },
];

export function Process() {
  return (
    <section id="processo" className="relative border-y border-border/60 bg-surface/40 py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-20 max-w-2xl">
          <div className="text-[10px] uppercase tracking-[0.4em] text-gold/80">
            — Processo
          </div>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            Como funciona, do agendamento à entrega.
          </h2>
        </div>

        <ol className="relative grid gap-12 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent md:block" />
          {steps.map((s) => (
            <li key={s.n} className="relative">
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-background font-display text-sm text-gold">
                {s.n}
              </div>
              <h3 className="mt-8 font-display text-xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
