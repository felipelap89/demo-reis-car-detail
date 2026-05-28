import heroCar from "@/assets/hero-car.jpg";

const WHATSAPP_URL =
  "https://wa.me/?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.";

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden pt-32">
      <div className="absolute inset-0">
        <img
          src={heroCar}
          alt="Carro premium com brilho intenso"
          width={1920}
          height={1280}
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_30%,var(--background)_85%)]" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col px-6 pb-32 lg:px-10">
        <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-gold/80">
          <span className="h-px w-10 bg-gold/60" />
          São Luís — Maranhão
        </div>

        <h1 className="mt-8 max-w-4xl font-display text-5xl leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl xl:text-[88px]">
          Proteção <em className="not-italic text-gradient-gold">premium</em> e
          acabamento de alto padrão para o seu veículo.
        </h1>

        <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          PPF, vitrificação, polimento técnico e detailing em São Luís para quem
          busca brilho, proteção e cuidado nos mínimos detalhes.
        </p>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center justify-center gap-3 rounded-sm bg-gradient-gold px-8 py-4 text-xs uppercase tracking-[0.25em] text-primary-foreground shadow-glow transition hover:brightness-110"
          >
            Solicitar orçamento
            <span aria-hidden className="transition group-hover:translate-x-1">
              →
            </span>
          </a>
          <a
            href="#servicos"
            className="inline-flex items-center justify-center gap-3 rounded-sm border border-border px-8 py-4 text-xs uppercase tracking-[0.25em] text-foreground transition hover:border-gold/60 hover:text-gold"
          >
            Ver serviços
          </a>
        </div>

        <div className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-border/60 bg-border/60 sm:mt-32 md:grid-cols-4">
          {[
            { k: "PPF", v: "Película de proteção" },
            { k: "9H+", v: "Vitrificação cerâmica" },
            { k: "Detail", v: "Acabamento revisado" },
            { k: "1:1", v: "Atendimento agendado" },
          ].map((item) => (
            <div key={item.k} className="bg-background/80 px-6 py-6 backdrop-blur">
              <div className="font-display text-2xl text-gold">{item.k}</div>
              <div className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {item.v}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
