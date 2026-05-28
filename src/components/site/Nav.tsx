import { useEffect, useState } from "react";

const links = [
  { href: "#servicos", label: "Serviços" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#processo", label: "Processo" },
  { href: "#galeria", label: "Galeria" },
];

const WHATSAPP_URL =
  "https://wa.me/?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-7 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-background/70 border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <a href="#top" className="group flex items-center gap-3">
          <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-sm border border-gold/50">
            <span className="font-display text-xl text-gold">R</span>
            <span className="absolute -bottom-[1px] left-1/2 h-px w-4 -translate-x-1/2 bg-gradient-gold" />
          </span>
          <div className="leading-tight">
            <div className="font-display text-lg tracking-wide">Reis</div>
            <div className="-mt-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Car Detail
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground transition hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-sm border border-gold/60 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-gold transition hover:bg-gold hover:text-primary-foreground sm:inline-block"
        >
          Orçamento
        </a>
      </div>
    </header>
  );
}
