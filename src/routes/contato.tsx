import { createFileRoute } from "@tanstack/react-router";
import { brand } from "@/config/brand";
import { ChannelsSection } from "@/components/site/ChannelsSection";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — PRimtZ" },
      { name: "description", content: "Fale com a PRimtZ sobre produtos e presentes personalizados." },
      { property: "og:title", content: "Contato — PRimtZ" },
      { property: "og:description", content: "Converse com a PRimtZ sobre produtos e personalizados." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contato,
});

function Contato() {
  return (
    <>
      <section className="container-site pt-16">
        <p className="eyebrow">Contato</p>
        <h1 className="mt-4 max-w-3xl text-5xl leading-[1.05] md:text-7xl">Vamos conversar.</h1>
        <p className="mt-8 max-w-xl text-muted-foreground">
          Dúvidas sobre um produto ou uma ideia de peça personalizada? Escolha um dos canais abaixo ou envie um e-mail. Avaliamos cada encomenda conforme a viabilidade de fabricação.
        </p>
        {brand.email ? (
          <a href={`mailto:${brand.email}`} className="btn-site-outline mt-10">{brand.email}</a>
        ) : (
          <p className="mt-10 text-sm text-muted-foreground">Canais de contato em breve.</p>
        )}
      </section>
      <ChannelsSection />
    </>
  );
}
