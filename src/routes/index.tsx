import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CreditCard, MessageCircle, UserRound } from "lucide-react";
import { collections, featuredProducts, products, mokiCover } from "@/data/products";
import { ProductCard } from "@/components/site/ProductCard";
import { Button } from "@/components/ui/button";
import { ChannelsSection } from "@/components/site/ChannelsSection";
import { whatsappLink } from "@/config/brand";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "PRimtZ — Mokis, colecionáveis e personalizados" },
    { name: "description", content: "Conheça os Mokis colecionáveis: aleatório por R$ 20 ou escolhido por R$ 40. Utilitários, bonecos e encomendas personalizadas na PRimtZ." },
    { property: "og:title", content: "PRimtZ — Mokis, colecionáveis e personalizados" },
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
        <div className="container-site flex flex-wrap items-center justify-between gap-2 py-3 text-xs">
          <span>Pequenos detalhes. Muito mais personalidade.</span>
          <span className="flex items-center gap-2"><CreditCard className="h-4 w-4 text-brand-cyan" /> Pix, cartão e boleto pelo Mercado Pago</span>
        </div>
      </div>
      <section className="container-site pt-8 md:pt-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div><p className="eyebrow">Colecionáveis PRimtZ</p><h1 className="mt-2 text-5xl md:text-6xl">Mokis</h1><p className="mt-3 text-muted-foreground">Quebre o ovo. Descubra seu novo monstrinho.</p></div>
          <Button asChild className="h-auto py-3"><Link to="/mokis">Começar minha coleção <ArrowRight className="h-4 w-4" /></Link></Button>
        </div>
        <Link to="/mokis" className="mt-6 block"><img src={mokiCover} alt="Conceitos de Mokis azul, rosa e dragão dentro de ovos" width={1254} height={627} className="aspect-[2/1] w-full bg-secondary object-contain md:aspect-[4/1]" /></Link>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm"><p><span className="font-bold text-primary">Aleatório · R$ 20</span><span className="mx-3 text-muted-foreground">ou</span><span className="font-bold text-accent">Escolhido · R$ 40</span></p><p className="text-xs text-muted-foreground">Conceitos ilustrativos da coleção</p></div>
        <div className="mt-10 flex items-center justify-between gap-4"><h2 className="text-2xl">Mais da PRimtZ</h2><Button asChild variant="link"><Link to="/produtos" search={{}}>Todo o catálogo <ArrowRight /></Link></Button></div>
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 lg:grid-cols-4">{featured.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      </section>
      <section className="mt-14 border-y border-border bg-secondary">
        <div className="container-site grid gap-7 py-8 md:grid-cols-3">
          {[
            { icon: CreditCard, title: "Pagamento seguro", text: "Pix, cartão e boleto pelo Mercado Pago.", href: "" },
            { icon: UserRound, title: "Sua conta, seus pedidos", text: "Endereços e pedidos reunidos em um só lugar.", href: "" },
            { icon: MessageCircle, title: "Atendimento direto", text: "Tire dúvidas sobre prazos e personalizados pelo WhatsApp.", href: whatsappLink("Olá, PRimtZ! Tenho uma dúvida sobre prazos e personalizados.") },
          ].map((item) => {
            const content = <><item.icon className="mt-1 h-6 w-6 shrink-0 text-primary" /><div><h3 className="text-sm font-bold">{item.title}</h3><p className="mt-1 text-sm text-muted-foreground">{item.text}</p></div></>;
            return item.href
              ? <a key={item.title} href={item.href} target="_blank" rel="noreferrer" className="flex gap-4 rounded-md transition-colors hover:text-primary">{content}</a>
              : <div key={item.title} className="flex gap-4">{content}</div>;
          })}
        </div>
      </section>
      <section className="container-site py-12">
        <div className="flex items-end justify-between gap-4"><h2 className="text-3xl">Mais para descobrir</h2><Link to="/produtos" search={{}} className="link-underline text-sm">Ver tudo →</Link></div>
        <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 lg:grid-cols-4">{products.filter((p) => !p.featured && !p.mokiMode).map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      </section>
      <section className="mt-10 border-t border-border bg-secondary py-10">
        <div className="container-site"><h2 className="text-3xl">Encontre o seu universo</h2><div className="mt-7 grid grid-cols-2 gap-6 md:grid-cols-3">{collections.map((c) => <Link key={c.slug} to={c.path} className="group"><img src={c.image} alt={c.name} loading="lazy" className="aspect-[4/3] w-full rounded-md object-cover" /><h3 className="mt-3 text-xl">{c.name}</h3><p className="mt-2 text-sm text-muted-foreground">{c.description}</p></Link>)}</div></div>
      </section>
      <ChannelsSection />
    </>
  );
}
