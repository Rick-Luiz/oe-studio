import { ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { collections, collectionProducts, customIdeas, type CollectionSlug } from "@/data/products";
import { ProductCard } from "@/components/site/ProductCard";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/config/brand";

export function CollectionPage({ slug }: { slug: CollectionSlug }) {
  const collection = collections.find((c) => c.slug === slug);
  if (!collection) return null;
  const list = collectionProducts(slug);
  const invitation = slug === "bonecos"
    ? "Não encontrou seu personagem ou action figure preferido? Conte para a gente pelo WhatsApp e peça uma encomenda."
    : slug === "religiosos"
      ? "Não encontrou o santo ou a imagem de devoção que procura? Fale com a gente pelo WhatsApp para consultar uma encomenda."
      : "Tamanho, detalhes e orçamento combinados com você.";
  return <section className="container-site py-10 md:py-14">
    <p className="eyebrow">Universo PRimtZ</p>
    <div className="mt-3 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-7">
      <div><h1 className="text-4xl md:text-5xl">{collection.name}</h1><p className="mt-4 max-w-2xl text-muted-foreground">{collection.description}</p></div>
      <Button asChild variant="outline"><Link to="/produtos" search={{}}>Todo o catálogo <ArrowRight /></Link></Button>
    </div>
    {slug === "personalizados" && <div className="mt-8 grid gap-7 border-b border-border pb-8 md:grid-cols-3">
      {customIdeas.map((idea) => <div key={idea.name}><h2 className="text-xl">{idea.name}</h2><p className="mt-3 text-sm text-muted-foreground">{idea.description}</p><Button className="mt-4" variant="link" asChild><a href={whatsappLink(`Olá, PRimtZ! Quero uma encomenda: ${idea.name}.`)} target="_blank" rel="noreferrer">Pedir orçamento <ArrowRight /></a></Button></div>)}
    </div>}
    {list.length > 0 && <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-9 md:gap-x-6 lg:grid-cols-4">{list.map((p) => <ProductCard key={p.slug} product={p} />)}</div>}
    {slug === "utilitarios" && <p className="mt-9 text-sm text-muted-foreground">Tem uma ideia para porta-chaves, pote de alho ou outro objeto para sua rotina? Conte para a gente.</p>}
    <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-8">
      <div><h2 className="text-2xl">Do seu jeito.</h2><p className="mt-2 max-w-xl text-sm text-muted-foreground">{invitation}</p></div>
      <Button asChild className="h-auto whitespace-normal py-3"><a href={whatsappLink(`Olá, PRimtZ! Tenho interesse em ${collection.name.toLowerCase()} e gostaria de conversar sobre uma encomenda.`)} target="_blank" rel="noreferrer"><MessageCircle /> Conversar sobre uma encomenda</a></Button>
    </div>
  </section>;
}