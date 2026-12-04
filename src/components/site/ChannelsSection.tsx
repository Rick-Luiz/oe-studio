import { brand, whatsappLink } from "@/config/brand";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ChannelsSection() {
  const items = [
    { label: "WhatsApp", href: whatsappLink("Olá, PRimtZ! Quero fazer um pedido."), cta: "Chamar no WhatsApp" },
    { label: "Shopee", href: brand.shopee },
    { label: "TikTok Shop", href: brand.tiktokShop },
    { label: "Mercado Livre", href: brand.mercadoLivre },
  ];
  return (
    <section className="container-site mt-14 border-t border-border pt-10" aria-labelledby="channels-title">
      <p className="eyebrow">Onde encontrar</p>
      <h2 id="channels-title" className="mt-3 max-w-2xl text-3xl">PRimtZ nas suas lojas favoritas</h2>
      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((i) => {
          const inner = (
            <>
              <ShoppingBag className="h-5 w-5 text-primary" />
              <h3 className="mt-3 text-xl">{i.label}</h3>
              {i.href ? <Button asChild variant="link" className="mt-3 px-0"><a href={i.href} target="_blank" rel="noreferrer">{"cta" in i ? i.cta : "Visitar nossa loja"} <ArrowUpRight /></a></Button> : <p className="mt-3 text-sm text-muted-foreground">Em breve</p>}
            </>
          );
          return <div key={i.label} className="border-t-2 border-primary bg-secondary p-6">{inner}</div>;
        })}
      </div>
    </section>
  );
}
