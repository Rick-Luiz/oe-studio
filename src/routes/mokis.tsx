import { createFileRoute } from "@tanstack/react-router";
import { MokiShop } from "@/components/site/MokiShop";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/mokis")({
  head: () => pageMeta("Mokis colecionáveis", "Monstrinhos em ovos para quebrar. Moki aleatório por R$ 20 ou escolhido por R$ 40, na PRimtZ."),
  component: Mokis,
});

function Mokis() {
  return <><section className="container-site pt-10"><p className="eyebrow">Colecionáveis PRimtZ</p><h1 className="mt-3 text-5xl md:text-6xl">Mokis</h1><p className="mt-4 max-w-2xl text-muted-foreground">Um ovo. Um novo monstrinho. Uma coleção cheia de personalidade.</p></section><MokiShop /></>;
}