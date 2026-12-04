import { useState } from "react";
import { Egg, Check, Shuffle, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { chosenMokis, randomMoki, formatPrice, mokiPrices } from "@/data/products";
import { useCart } from "@/lib/cart";

export function MokiShop() {
  const [mode, setMode] = useState<"random" | "chosen">("random");
  const [chosen, setChosen] = useState<string | null>(null);
  const models = chosenMokis();
  const selected = mode === "random" ? randomMoki() : models.find((m) => m.slug === chosen);
  const { add } = useCart();
  return <section className="container-site py-10" aria-labelledby="moki-buy-title">
    <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="eyebrow">Sua coleção começa aqui</p><h2 id="moki-buy-title" className="mt-2 text-3xl">Qual vai ser o seu Moki?</h2></div><span className="text-sm text-muted-foreground">1 ovo · 1 monstrinho</span></div>
    <div className="mt-6 grid gap-3 sm:grid-cols-2" role="group" aria-label="Modalidade do Moki">
      <Button variant={mode === "random" ? "default" : "outline"} aria-pressed={mode === "random"} onClick={() => setMode("random")} className={`h-auto justify-start whitespace-normal p-5 text-left ${mode === "random" ? "bg-primary text-primary-foreground" : ""}`}><Shuffle className="shrink-0" /><span className="flex-1"><span className="block font-bold">Aleatório</span><span className="block text-xs font-normal">O monstrinho é uma surpresa</span></span><span className="font-bold">{formatPrice(mokiPrices.random)}</span></Button>
      <Button variant={mode === "chosen" ? "default" : "outline"} aria-pressed={mode === "chosen"} onClick={() => setMode("chosen")} className={`h-auto justify-start whitespace-normal p-5 text-left ${mode === "chosen" ? "bg-accent text-accent-foreground hover:bg-accent/90" : ""}`}><Check className="shrink-0" /><span className="flex-1"><span className="block font-bold">Escolhido</span><span className="block text-xs font-normal">Você escolhe seu monstrinho</span></span><span className="font-bold">{formatPrice(mokiPrices.chosen)}</span></Button>
    </div>
    <div className="mt-7 grid grid-cols-3 gap-3 md:gap-6" role="group" aria-label="Modelos de Mokis">
      {models.map((m) => <div key={m.slug}>
        <Button variant="outline" disabled={mode === "random"} aria-label={`Escolher ${m.name.replace(" — Escolhido", "")}`} aria-pressed={mode === "chosen" && chosen === m.slug} onClick={() => setChosen(m.slug)} className={`relative block h-auto w-full overflow-hidden p-0 disabled:opacity-100 ${mode === "chosen" && chosen === m.slug ? "border-2 border-accent" : "border-border"}`}>
          <img src={m.images[0]} alt={m.name.replace(" — Escolhido", "")} className="aspect-[4/5] w-full object-cover" />
          {mode === "chosen" && chosen === m.slug && <span className="absolute right-2 top-2 rounded-full bg-accent p-1 text-accent-foreground"><Check /></span>}
        </Button><h3 className="mt-3 text-center text-sm md:text-lg">{m.name.replace(" — Escolhido", "")}</h3>
      </div>)}
    </div>
    <div className="mt-8 flex flex-col justify-between gap-5 border-y border-border py-6 sm:flex-row sm:items-center">
      <div><p className="text-lg font-bold">{selected?.name ?? "Escolha seu monstrinho"}</p><p className="mt-1 text-sm text-muted-foreground">{mode === "random" ? "Modelo aleatório, enviado dentro de um ovo para quebrar." : "O modelo selecionado, enviado dentro de um ovo para quebrar."}</p><p className="mt-2 text-2xl font-bold">{formatPrice(mokiPrices[mode])}</p></div>
      <Button className="h-auto py-4" disabled={!selected} onClick={() => { if (selected) add(selected.slug, null); }}><ShoppingBag />{selected ? "Adicionar Moki ao carrinho" : "Escolha um Moki"}</Button>
    </div>
    <div className="mt-6 flex gap-3 text-sm text-muted-foreground"><Egg className="h-5 w-5 shrink-0 text-primary" /><div><p>Quebre o ovo. Descubra o Moki. Comece sua coleção.</p><p className="mt-2">No aleatório, o modelo não pode ser escolhido e podem vir repetidos. Os três visuais apresentados são conceitos ilustrativos; os modelos finais serão confirmados antes do envio.</p></div></div>
  </section>;
}