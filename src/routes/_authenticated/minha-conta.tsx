import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AddressForm, emptyAddress, type AddressDraft } from "@/components/site/AddressForm";
import { addressSchema, fieldErrors, formatAddress, ORDER_STATUS_LABEL } from "@/lib/address";
import { formatPrice } from "@/data/products";
import { useAuth } from "@/lib/auth";
import { whatsappLink } from "@/config/brand";
import { formatPhone } from "@/lib/form-fields";

export const Route = createFileRoute("/_authenticated/minha-conta")({
  head: () => ({
    meta: [
      { title: "Minha conta — PRimtZ" },
      { name: "description", content: "Seus pedidos, dados e endereços na PRimtZ." },
      { property: "og:title", content: "Minha conta — PRimtZ" },
      { property: "og:description", content: "Acompanhe seus pedidos na PRimtZ." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Conta,
});

type Line = { title: string; quantity: number; unit_price: number };

function Conta() {
  const { signOut } = useAuth();
  const qc = useQueryClient();
  const { data } = useQuery({
    queryKey: ["account"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      const id = u.user!.id;
      const [p, a, o] = await Promise.all([
        supabase.from("profiles").select("full_name, phone").eq("id", id).maybeSingle(),
        supabase.from("addresses").select("*").order("created_at", { ascending: false }),
        supabase.from("orders").select("*").order("created_at", { ascending: false }),
      ]);
      return { id, email: u.user!.email ?? "", profile: p.data, addresses: a.data ?? [], orders: o.data ?? [] };
    },
  });

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [savedMsg, setSavedMsg] = useState("");
  const [draft, setDraft] = useState<AddressDraft>(emptyAddress);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    setName(data?.profile?.full_name ?? "");
    setPhone(formatPhone(data?.profile?.phone ?? ""));
  }, [data?.profile]);

  async function saveProfile() {
    if (!data) return;
    await supabase.from("profiles").update({ full_name: name.trim(), phone: phone.replace(/\D/g, ""), updated_at: new Date().toISOString() }).eq("id", data.id);
    setSavedMsg("Dados salvos.");
    qc.invalidateQueries({ queryKey: ["account"] });
  }
  async function addAddress() {
    if (!data) return;
    const r = addressSchema.safeParse(draft);
    if (!r.success) return setErrors(fieldErrors(r.error));
    await supabase.from("addresses").insert({ ...r.data, user_id: data.id, is_default: data.addresses.length === 0 });
    setDraft(emptyAddress); setErrors({}); setAdding(false);
    qc.invalidateQueries({ queryKey: ["account"] });
  }
  async function removeAddress(id: string) {
    await supabase.from("addresses").delete().eq("id", id);
    qc.invalidateQueries({ queryKey: ["account"] });
  }

  return (
    <section className="container-site py-12 md:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Minha conta</p>
          <h1 className="mt-3 text-4xl md:text-5xl">Olá{data?.profile?.full_name ? `, ${data.profile.full_name.split(" ")[0]}` : ""}!</h1>
          <p className="mt-2 text-sm text-muted-foreground">{data?.email}</p>
        </div>
        <Button variant="outline" className="rounded-full" onClick={signOut}>Sair</Button>
      </div>

      <Tabs defaultValue="pedidos" className="mt-10">
        <TabsList>
          <TabsTrigger value="pedidos">Meus pedidos</TabsTrigger>
          <TabsTrigger value="dados">Meus dados</TabsTrigger>
          <TabsTrigger value="enderecos">Endereços</TabsTrigger>
        </TabsList>

        <TabsContent value="pedidos" className="mt-6 space-y-4">
          {data && data.orders.length === 0 && <p className="card-site p-8 text-muted-foreground">Você ainda não fez nenhum pedido.</p>}
          {data?.orders.map((o) => {
            const lines = (o.items as unknown as Line[]) ?? [];
            const addr = o.shipping_address as unknown as Parameters<typeof formatAddress>[0];
            return (
              <article key={o.id} className="card-site p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Pedido nº {o.id.slice(0, 8).toUpperCase()} · {new Date(o.created_at).toLocaleDateString("pt-BR")}</p>
                    <p className="mt-1 text-lg font-semibold">{formatPrice(Number(o.total))}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${o.status === "pago" ? "bg-success/15 text-success" : o.status === "recusado" || o.status === "cancelado" ? "bg-destructive/15 text-destructive" : "bg-primary/15 text-primary"}`}>
                    {ORDER_STATUS_LABEL[o.status] ?? o.status}
                  </span>
                </div>
                <ul className="mt-4 space-y-1 text-sm">
                  {lines.map((l, i) => <li key={i}>{l.quantity}x {l.title}</li>)}
                </ul>
                {(o.shipping_method || Number(o.shipping_cost) > 0) && <p className="mt-3 text-sm text-muted-foreground">Frete: {o.shipping_method === "expresso" ? "Expresso" : o.shipping_method === "economico" ? "Econômico" : "Envio"} · {formatPrice(Number(o.shipping_cost))}</p>}
                {addr && <p className="mt-3 text-xs text-muted-foreground">Entrega: {formatAddress(addr)}</p>}
                <Button asChild variant="outline" className="mt-4 rounded-full">
                  <a href={whatsappLink(`Olá, PRimtZ! Quero falar sobre o pedido nº ${o.id.slice(0, 8).toUpperCase()} (${formatPrice(Number(o.total))}):\n${lines.map((l) => `• ${l.quantity}x ${l.title}`).join("\n")}`)} target="_blank" rel="noreferrer">Falar sobre este pedido no WhatsApp</a>
                </Button>
              </article>
            );
          })}
        </TabsContent>

        <TabsContent value="dados" className="mt-6">
          <div className="card-site max-w-xl space-y-4 p-6 md:p-8">
            <div className="space-y-1.5"><Label htmlFor="pn">Nome completo</Label><Input id="pn" value={name} onChange={(e) => setName(e.target.value)} className="h-11" /></div>
            <div className="space-y-1.5"><Label htmlFor="pp">Celular com DDD</Label><Input id="pp" type="tel" inputMode="tel" autoComplete="tel" maxLength={15} placeholder="(11) 90000-0000" value={phone} onChange={(e) => setPhone(formatPhone(e.target.value))} className="h-11" /></div>
            <Button className="btn-site h-auto" onClick={saveProfile}>Salvar dados</Button>
            {savedMsg && <p role="status" className="text-sm text-success">{savedMsg}</p>}
          </div>
        </TabsContent>

        <TabsContent value="enderecos" className="mt-6 space-y-4">
          {data?.addresses.map((a) => (
            <div key={a.id} className="card-site flex items-start justify-between gap-4 p-5 text-sm">
              <div><p className="font-semibold">{a.recipient}</p><p className="text-muted-foreground">{formatAddress(a)}</p></div>
              <Button variant="ghost" size="icon" aria-label="Excluir endereço" onClick={() => removeAddress(a.id)}><Trash2 className="h-4 w-4" /></Button>
            </div>
          ))}
          {adding ? (
            <div className="card-site p-6 md:p-8">
              <AddressForm value={draft} onChange={setDraft} errors={errors} />
              <div className="mt-6 flex gap-3">
                <Button className="btn-site h-auto" onClick={addAddress}>Salvar endereço</Button>
                <Button variant="ghost" onClick={() => setAdding(false)}>Cancelar</Button>
              </div>
            </div>
          ) : (
            <Button variant="outline" className="rounded-full" onClick={() => setAdding(true)}>Adicionar endereço</Button>
          )}
        </TabsContent>
      </Tabs>
    </section>
  );
}
