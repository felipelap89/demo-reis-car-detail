const services = [
  {
    code: "S.01",
    title: "PPF",
    sub: "Paint Protection Film",
    body: "Película de poliuretano de alta performance aplicada sobre a pintura, formando uma barreira contra impactos, riscos e detritos.",
    benefit: "Pintura blindada sem alterar a aparência original.",
  },
  {
    code: "S.02",
    title: "Vitrificação",
    sub: "Coating cerâmico",
    body: "Aplicação de coating cerâmico de alta dureza para criar uma camada hidrofóbica de longa duração sobre a pintura.",
    benefit: "Brilho profundo e proteção por anos.",
  },
  {
    code: "S.03",
    title: "Polimento técnico",
    sub: "Correção de pintura",
    body: "Remoção controlada de micro-riscos, swirls e marcas de lavagem, devolvendo profundidade e uniformidade à superfície.",
    benefit: "Acabamento espelhado, sem holograma.",
  },
  {
    code: "S.04",
    title: "Lavagem detalhada",
    sub: "Premium wash",
    body: "Lavagem por etapas com produtos pH neutro, técnica de dois baldes e secagem com microfibras dedicadas.",
    benefit: "Limpeza segura que preserva a pintura.",
  },
  {
    code: "S.05",
    title: "Higienização interna",
    sub: "Cabine premium",
    body: "Limpeza profunda de bancos, forrações, painel e plásticos, com produtos específicos para cada material.",
    benefit: "Ambiente interno renovado e saudável.",
  },
  {
    code: "S.06",
    title: "Proteção de pintura",
    sub: "Selantes & ceras",
    body: "Aplicação de selantes sintéticos e ceras técnicas como camada adicional de proteção e realce visual.",
    benefit: "Brilho instantâneo e fácil manutenção.",
  },
];

export function Services() {
  return (
    <section id="servicos" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-20 max-w-2xl">
          <div className="text-[10px] uppercase tracking-[0.4em] text-gold/80">
            — Serviços
          </div>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            Tratamentos técnicos pensados para preservar e valorizar.
          </h2>
        </div>

        <div className="grid gap-px overflow-hidden rounded-sm border border-border/60 bg-border/60 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.code}
              className="group relative flex flex-col bg-background/60 p-8 transition hover:bg-surface-2"
            >
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                <span>{s.code}</span>
                <span className="text-gold/70">{s.sub}</span>
              </div>
              <h3 className="mt-6 font-display text-3xl">{s.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {s.body}
              </p>
              <div className="mt-8 border-t border-border/60 pt-4 text-xs italic text-gold/90">
                {s.benefit}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
