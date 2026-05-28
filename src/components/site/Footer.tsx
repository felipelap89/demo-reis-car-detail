export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-gold/50 font-display text-xl text-gold">
                R
              </span>
              <div>
                <div className="font-display text-lg">Reis Car Detail</div>
                <div className="-mt-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  São Luís — MA
                </div>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Estética automotiva premium com foco em proteção, brilho e
              acabamento técnico.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-12 text-sm sm:gap-20">
            <div>
              <div className="mb-4 text-[10px] uppercase tracking-[0.3em] text-gold/80">
                Navegação
              </div>
              <ul className="space-y-3 text-muted-foreground">
                <li><a href="#servicos" className="hover:text-foreground">Serviços</a></li>
                <li><a href="#diferenciais" className="hover:text-foreground">Diferenciais</a></li>
                <li><a href="#processo" className="hover:text-foreground">Processo</a></li>
                <li><a href="#galeria" className="hover:text-foreground">Galeria</a></li>
              </ul>
            </div>
            <div>
              <div className="mb-4 text-[10px] uppercase tracking-[0.3em] text-gold/80">
                Atendimento
              </div>
              <ul className="space-y-3 text-muted-foreground">
                <li>São Luís · MA</li>
                <li>Por agendamento</li>
                <li>Avaliação consultiva</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 h-px hairline" />

        <div className="mt-8 flex flex-col gap-4 text-[11px] text-muted-foreground/80 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl leading-relaxed">
            Página demonstrativa não oficial, criada apenas como proposta visual.
            Não representa comunicação oficial da empresa. Imagens meramente
            ilustrativas.
          </p>
          <p className="uppercase tracking-[0.3em]">
            © {new Date().getFullYear()} — Demo visual
          </p>
        </div>
      </div>
    </footer>
  );
}
