import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { whatsappLink } from "@/config/brand";
import { confirmPayment } from "@/lib/checkout.functions";

type Resultado = "aprovado" | "pendente" | "recusado";
const RESULTS: Resultado[] = ["aprovado", "pendente", "recusado"];
const idOf = (v: unknown) => (typeof v === "string" || typeof v === "number" ? String(v).slice(0, 40) : undefined);

export const Route = createFileRoute("/pedido")({
  validateSearch: (s: Record<string, unknown>): { resultado?: Resultado | undefined; payment_id?: string | undefined; pedido?: string | undefined } => ({
    resultado: RESULTS.includes(s["resultado"] as Resultado) ? (s["resultado"] as Resultado) : undefined,
    payment_id: idOf(s["payment_id"]),
    pedido: idOf(s["pedido"]),
  }),
  head: () => ({
    meta: [
      { title: "Seu pedido — PRimtZ" },
      { name: "description", content: "Acompanhe o status do pagamento do seu pedido na PRimtZ." },
      { property: "og:title", content: "Seu pedido — PRimtZ" },
      { property: "og:description", content: "Status do pagamento do seu pedido na PRimtZ." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: PedidoPage,
});

const COPY: Record<Resultado, { title: string; text: string }> = {
  aprovado: { title: "Pagamento aprovado!", text: "Obrigado pela compra! Seu pagamento foi confirmado com frete incluso. Seu pedido já entrou em produção (2 a 5 dias úteis) e você receberá o código de rastreio assim que for postado." },
  pendente: { title: "Pagamento em análise", text: "Assim que o pagamento for confirmado, seu pedido entra em produção. Pix e boleto podem levar alguns minutos." },
  recusado: { title: "Pagamento não concluído", text: "Nenhum valor foi cobrado. Você pode tentar novamente pelo carrinho." },
};
const FROM_STATUS: Record<string, Resultado> = { pago: "aprovado", em_analise: "pendente", aguardando_pagamento: "pendente", recusado: "recusado", cancelado: "recusado" };

function PedidoPage() {
  const { resultado = "pendente", payment_id, pedido } = Route.useSearch();
  const [status, setStatus] = useState<Resultado>(resultado);
  const { clear } = useCart();
  const confirm = useServerFn(confirmPayment);

  useEffect(() => {
    if (!payment_id || !/^\d+$/.test(payment_id)) return;
    confirm({ data: { paymentId: payment_id } })
      .then((r) => { if (r.ok) setStatus(FROM_STATUS[r.status] ?? "pendente"); })
      .catch(() => {});
  }, [payment_id, confirm]);
  useEffect(() => {
    if (status !== "recusado") clear();
  }, [status, clear]);

  const copy = COPY[status];
  const code = pedido?.slice(0, 8).toUpperCase();
  const wa = whatsappLink(`Olá, PRimtZ! Fiz o pedido nº ${code ?? ""} pelo site.`);

  return (
    <section className="container-site flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">Seu pedido</p>
      <h1 className="mt-4 text-4xl lg:text-5xl">{copy.title}</h1>
      <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">{copy.text}</p>
      {code && <p className="mt-4 text-sm text-muted-foreground">Pedido nº {code}</p>}
      <div className="mt-10 flex flex-wrap gap-3">
        <Link to="/minha-conta" className="btn-site">Ver meus pedidos</Link>
        {wa && status !== "recusado" && <a href={wa} target="_blank" rel="noreferrer" className="btn-site-outline">Falar no WhatsApp</a>}
        <Link to="/produtos" search={{}} className="btn-site-outline">Continuar comprando</Link>
      </div>
    </section>
  );
}
