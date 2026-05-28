import wheel from "@/assets/wheel.jpg";
import interior from "@/assets/interior.jpg";
import headlight from "@/assets/headlight.jpg";
import ppf from "@/assets/ppf.jpg";
import paint from "@/assets/paint-closeup.jpg";

const tiles = [
  { src: ppf, label: "PPF · Aplicação técnica", span: "md:col-span-2 md:row-span-2" },
  { src: wheel, label: "Rodas · Acabamento", span: "" },
  { src: headlight, label: "Faróis · Brilho profundo", span: "" },
  { src: interior, label: "Interior · Higienização", span: "md:col-span-2" },
  { src: paint, label: "Pintura · Espelhamento", span: "" },
];

export function Gallery() {
  return (
    <section id="galeria" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.4em] text-gold/80">
              — Galeria
            </div>
            <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight sm:text-5xl">
              Cada superfície, tratada como uma peça única.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Registros ilustrativos do padrão técnico e estético que orienta o
            trabalho — pintura, rodas, faróis e cabine.
          </p>
        </div>

        <div className="grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[260px] md:grid-cols-4">
          {tiles.map((t, i) => (
            <figure
              key={i}
              className={`group relative overflow-hidden rounded-sm border border-border/60 ${t.span}`}
            >
              <img
                src={t.src}
                alt={t.label}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent" />
              <figcaption className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.3em] text-foreground/90">
                {t.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
