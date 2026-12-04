import { createFileRoute, Link } from "@tanstack/react-router";
import { mokiCover } from "@/data/products";

export const Route = createFileRoute("/sobre")({
  head: () => ({ meta: [
    { title: "Sobre a PRimtZ — Mokis e peças personalizadas" },
    { name: "description", content: "Conheça a PRimtZ e os Mokis: monstrinhos colecionáveis em ovos surpresa, bonecos e presentes sob encomenda." },
    { property: "og:title", content: "Sobre a PRimtZ — Mokis e peças personalizadas" },
    { property: "og:description", content: "Um universo de monstrinhos para colecionar e ideias personalizadas para presentear." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Sobre,
});

function Sobre() {
  return <>
    <section className="container-site py-12 md:py-16">
      <p className="eyebrow">Nossa marca</p>
      <h1 className="mt-4 text-4xl md:text-5xl">Pequenos monstros. Grandes histórias.</h1>
      <p className="mt-5 max-w-2xl text-xl text-muted-foreground">A PRimtZ transforma ideias em objetos com personalidade — para colecionar, usar e presentear.</p>
      <img src={mokiCover} alt="Conceitos de Mokis azul, rosa e dragão dentro de ovos" className="mt-10 aspect-[16/9] w-full rounded-md bg-secondary object-contain" />
    </section>
    <section className="container-site grid gap-8 pb-12 md:grid-cols-2">
      <h2 className="max-w-lg text-3xl">Uma coleção que começa com uma surpresa.</h2>
      <div className="space-y-5 text-muted-foreground">
        <p>Os Mokis são os monstrinhos colecionáveis da PRimtZ. Cada um chega dentro de um ovo para quebrar e revelar seu novo companheiro: você pode escolher seu modelo favorito ou receber uma surpresa e descobrir qual Moki entrou para a coleção.</p>
        <p>Além desse universo, criamos bonecos, utilitários, itens religiosos e presentes sob encomenda. Chaveiros para empresas, lembrancinhas de festas e miniaturas de pessoas ganham forma a partir da sua ideia, com detalhes combinados pelo WhatsApp.</p>
        <div className="flex flex-wrap gap-3">
          <Link to="/mokis" className="btn-site">Conhecer os Mokis</Link>
          <Link to="/personalizados" className="btn-site-outline">Criar uma encomenda</Link>
        </div>
      </div>
    </section>
  </>;
}
