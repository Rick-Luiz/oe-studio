import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CreditCard, MessageCircle, UserRound } from "lucide-react";
import { categories, featuredProducts, products } from "@/data/products";
import { ProductCard } from "@/components/site/ProductCard";
import { whatsappLink } from "@/config/brand";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "PRimtZ — Decoração, acessórios e presentes" },
    { name: "description", content: "Encontre decoração, organização, acessórios e presentes personalizados na PRimtZ. Compre online com Mercado Pago." },
    { property: "og:title", content: "PRimtZ — Decoração, acessórios e presentes" },
    { property: "og:description", content: "Produtos com personalidade para sua casa, sua mesa e seu dia a dia." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  const featured = featuredProducts();
  return (
    <>
      <div className="bg-ink text-ink-foreground">
        <div className="container-oe flex flex-wrap items-center justify-between gap-2 py-3 text-xs">
          <span>Pequenos detalhes. Muito mais personalidade.</span>
          <span className="flex items-center gap-2"><CreditCard className="h-4 w-4 text-brand-cyan" /> Pix, cartão e boleto pelo Mercado Pago</span>
        </div>
      </div>
      <section className="container-oe pt-10 md:pt-12">
        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-border pb-7">
          <div>
            <p className="eyebrow">Sua próxima descoberta</p>
            <h1 className="mt-2 text-4xl md:text-5xl">PRimtZ</h1>
            <p className="mt-3 max-w-xl text-muted-foreground">Para decorar, organizar, presentear. Encontre o detalhe que é a sua cara.</p>
          </div>
          <Link to="/produtos" search={{}} className="btn-oe">Todos os produtos <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <nav aria-label="Categorias" className="flex flex-wrap gap-x-7 gap-y-3 py-5 text-sm">
          {categories.map((c) => <Link key={c.slug} to="/produtos" search={{ categoria: c.slug }} className="link-underline font-medium hover:text-primary">{c.name}</Link>)}
        </nav>
        <div className="mt-3 flex items-center justify-between gap-4">
          <h2 className="text-2xl">Em destaque</h2>
          <span className="text-xs text-muted-foreground">Escolhidos para você</span>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 lg:grid-cols-4">
          {featured.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>
      <section className="mt-14 border-y border-border bg-secondary">
        <div className="container-oe grid gap-7 py-8 md:grid-cols-3">
          {[{ icon: CreditCard, title: "Pagamento seguro", text: "Pix, cartão e boleto pelo Mercado Pago." }, { icon: UserRound, title: "Sua conta, seus pedidos", text: "Endereços e pedidos reunidos em um só lugar." }, { icon: MessageCircle, title: "Atendimento direto", text: "Frete, prazo e personalizados pelo WhatsApp." }].map((item) => <div key={item.title} className="flex gap-4"><item.icon className="mt-1 h-6 w-6 shrink-0 text-primary" /><div><h3 className="text-sm font-bold">{item.title}</h3><p className="mt-1 text-sm text-muted-foreground">{item.text}</p></div></div>)}
        </div>
      </section>
      <section className="container-oe py-12">
        <div className="flex items-end justify-between gap-4"><h2 className="text-3xl">Mais para descobrir</h2><Link to="/produtos" search={{}} className="link-underline text-sm">Ver tudo →</Link></div>
        <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 lg:grid-cols-4">{products.filter((p) => !p.featured).map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      </section>
      <section className="bg-ink py-12 text-ink-foreground">
        <div className="container-oe flex flex-col justify-between gap-7 md:flex-row md:items-center">
          <div><p className="text-sm font-semibold text-brand-cyan">Um presente só seu</p><h2 className="mt-3 text-3xl">Sua ideia. Nosso próximo projeto.</h2><p className="mt-3 max-w-xl text-sm text-ink-foreground/75">Nomes, iniciais e peças sob medida. Converse com a gente sobre seu personalizado.</p></div>
          <a href={whatsappLink("Olá, PRimtZ! Quero um produto personalizado.")} target="_blank" rel="noreferrer" className="btn-oe shrink-0">Pedir personalizado <ArrowRight className="h-4 w-4" /></a>
        </div>
      </section>
    </>
  );
}
