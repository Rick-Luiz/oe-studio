import { Link } from "@tanstack/react-router";
import { Menu, X, UserRound } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CartButton } from "@/components/site/CartDrawer";
import logo from "@/assets/primtz-logo.png.asset.json";
import { CollectionNav } from "@/components/site/CollectionNav";

const nav = [
  { to: "/", label: "Início" },
  { to: "/produtos", label: "Produtos" },
  { to: "/sobre", label: "Sobre" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="container-site flex h-24 items-center justify-between">
        <Link to="/" aria-label="PRimtZ — início" onClick={() => setOpen(false)}>
          <img src={logo.url} alt="PRimtZ" width={96} height={86} className="h-20 w-24 object-contain" />
        </Link>
        <nav aria-label="Navegação principal" className="ml-auto mr-6 hidden items-center gap-10 md:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="link-underline text-sm text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:gap-6">
        <Button variant="ghost" size="icon" asChild><Link to="/minha-conta" aria-label="Minha conta"><UserRound className="h-5 w-5" /></Link></Button>
        <CartButton />
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
        </div>
      </div>
      <CollectionNav onNavigate={() => setOpen(false)} />
      {open && (
        <nav id="mobile-navigation" aria-label="Navegação móvel" className="container-site flex flex-col gap-1 pb-8 md:hidden animate-fade-up">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className="border-b border-border/60 py-4 font-display text-2xl"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
