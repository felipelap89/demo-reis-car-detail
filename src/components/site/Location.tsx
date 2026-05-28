export function Location() {
  return (
    <section className="relative py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-5 lg:px-10">
        <div className="lg:col-span-2">
          <div className="text-[10px] uppercase tracking-[0.4em] text-gold/80">
            — Localização
          </div>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            Atendimento em São Luís — MA.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Trabalho exclusivamente por agendamento, com foco em atendimento
            consultivo e dedicação total a cada veículo recebido.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-6 text-sm">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                Região
              </dt>
              <dd className="mt-2 font-display text-lg">São Luís · MA</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                Atendimento
              </dt>
              <dd className="mt-2 font-display text-lg">Por agendamento</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-3">
          <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-border/60">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,oklch(0.78_0.13_75/0.18),transparent_60%),radial-gradient(circle_at_70%_70%,oklch(0.78_0.13_75/0.12),transparent_55%)]" />
            <svg
              viewBox="0 0 600 380"
              className="absolute inset-0 h-full w-full opacity-50"
              aria-hidden
            >
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="oklch(0.78 0.13 75 / 0.15)"
                    strokeWidth="0.5"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              <path
                d="M40 240 Q150 180 250 220 T520 160"
                fill="none"
                stroke="oklch(0.78 0.13 75 / 0.6)"
                strokeWidth="1.2"
              />
              <path
                d="M80 80 Q200 140 320 110 T560 280"
                fill="none"
                stroke="oklch(0.78 0.13 75 / 0.4)"
                strokeWidth="1"
              />
            </svg>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <div className="relative mx-auto h-3 w-3">
                <span className="absolute inset-0 animate-ping rounded-full bg-gold/60" />
                <span className="absolute inset-0 rounded-full bg-gold" />
              </div>
              <div className="mt-4 font-display text-xl">São Luís</div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                Maranhão — Brasil
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
