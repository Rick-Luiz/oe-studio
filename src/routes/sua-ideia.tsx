import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/config/brand";
import { pageMeta } from "@/lib/page-meta";
import { dateInputToday } from "@/lib/form-fields";

export const Route = createFileRoute("/sua-ideia")({ head: () => pageMeta("Sua ideia personalizada", "Conte sua ideia à PRimtZ e peça um orçamento de uma peça personalizada pelo WhatsApp."), component: SuaIdeia });

function SuaIdeia() {
  const [idea, setIdea] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [date, setDate] = useState("");
  const today = dateInputToday();
  const message = ["Olá, PRimtZ! Tenho uma ideia de encomenda personalizada:", idea.trim(), `Quantidade: ${quantity}`, date ? `Data desejada: ${date.split("-").reverse().join("/")}` : "", "Podem avaliar a ideia e me passar um orçamento?"].filter(Boolean).join("\n");
  return <section className="container-site py-12 md:py-16">
    <p className="eyebrow">Feito para você</p><h1 className="mt-3 text-4xl md:text-5xl">Sua ideia</h1><p className="mt-4 max-w-2xl text-muted-foreground">Uma lembrancinha, um presente, uma peça que ainda não existe. Conte o que você imaginou.</p>
    <form className="mt-9 max-w-2xl space-y-6" onSubmit={(e) => e.preventDefault()}>
      <label className="block text-sm font-semibold" htmlFor="idea">O que você gostaria de criar?<textarea id="idea" value={idea} onChange={(e) => setIdea(e.target.value)} maxLength={3000} rows={6} placeholder="Ex.: 30 chaveiros de bailarina para o aniversário da minha filha..." className="mt-2 block w-full rounded-md border border-input bg-background p-4 font-normal" /></label>
      <div className="grid gap-6 sm:grid-cols-2"><label className="block text-sm font-semibold" htmlFor="quantity">Quantidade<input id="quantity" type="number" min={1} max={10000} value={quantity} onChange={(e) => setQuantity(Math.min(10000, Math.max(1, Number(e.target.value) || 1)))} className="mt-2 block w-full rounded-md border border-input bg-background p-3 font-normal" /></label><label className="block text-sm font-semibold" htmlFor="idea-date">Data desejada (opcional)<input id="idea-date" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className="mt-2 block w-full rounded-md border border-input bg-background p-3 font-normal" /></label></div>
      {idea.trim() ? <Button asChild className="h-auto whitespace-normal py-4"><a href={whatsappLink(message)} target="_blank" rel="noreferrer"><MessageCircle /> Enviar minha ideia no WhatsApp</a></Button> : <Button className="h-auto whitespace-normal py-4" disabled><MessageCircle /> Enviar minha ideia no WhatsApp</Button>}
      <p className="text-sm text-muted-foreground">Orçamento, prazo e viabilidade são confirmados na conversa. Você pode enviar fotos de referência pelo WhatsApp.</p>
    </form>
  </section>;
}