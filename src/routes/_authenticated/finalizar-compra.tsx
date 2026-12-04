import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Lock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AddressForm, emptyAddress, type AddressDraft } from "@/components/site/AddressForm";
import { useCart } from "@/lib/cart";
import { cartTotal } from "@/lib/cart-logic";
import { colors, formatPrice, getProduct, imageForColor } from "@/data/products";
import { addressSchema, customerSchema, fieldErrors, formatAddress } from "@/lib/address";
import { createCheckout } from "@/lib/checkout.functions";
import { whatsappLink } from "@/config/brand";
import { PRODUCTION_NOTICE, shippingOptions, type ShippingMethod } from "@/lib/shipping";

export const Route = createFileRoute("/_authenticated/finalizar-compra")({
  head: () => ({
    meta: [
      { title: "Finalizar compra — PRimtZ" },
      { name: "description", content: "Informe seus dados e endereço de entrega e pague com segurança." },
      { property: "og:title", content: "Finalizar compra — PRimtZ" },
      { property: "og:description", content: "Pagamento seguro com Pix, cartão ou boleto." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Checkout,
});

const ERR = {
  not_configured: "O pagamento online ainda não está ativo. Finalize pelo WhatsApp.",
  no_price: "Algum produto ainda não tem preço. Finalize pelo WhatsApp.",
  shipping: "Informe um CEP válido para calcular o frete.",
  provider: "Não foi possível abrir o pagamento agora. Tente de novo em instantes.",
} as const;

function Checkout() {
  const { items } = useCart();
  const total = cartTotal(items);
  const pay = useServerFn(createCheckout);

  const { data } = useQuery({
    queryKey: ["checkout-data"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) throw new Error("Entre na sua conta para continuar.");
      const [p, a] = await Promise.all([
        supabase.from("profiles").select("full_name, phone").eq("id", u.user.id).maybeSingle(),
        supabase.from("addresses").select("*").order("is_default", { ascending: false }).order("created_at", { ascending: false }),
      ]);
      return { userId: u.user.id, email: u.user.email ?? "", profile: p.data, addresses: a.data ?? [] };
    },
  });

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [selected, setSelected] = useState<string>("novo");
  const [draft, setDraft] = useState<AddressDraft>(emptyAddress);
  const [save, setSave] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [method, setMethod] = useState<ShippingMethod>("economico");
  const savedAddr = data?.addresses.find((a) => a.id === selected);
  const options = savedAddr ? shippingOptions(savedAddr.cep, savedAddr.state) : shippingOptions(draft.cep, draft.state);
  const ship = options.find((o) => o.method === method) ?? null;

  useEffect(() => {
    if (!data) return;
    setFullName((v) => v || data.profile?.full_name || "");
    setPhone((v) => v || data.profile?.phone || "");
    if (data.addresses[0]) setSelected(data.addresses[0].id);
  }, [data]);

  async function submit() {
    setError("");
    const c = customerSchema.safeParse({ fullName, phone });
    const saved = data?.addresses.find((a) => a.id === selected);
    const a = addressSchema.safeParse(saved ?? { ...draft, recipient: draft.recipient || fullName });
    const errs = { ...(c.success ? {} : fieldErrors(c.error)), ...(a.success || saved ? {} : fieldErrors(a.error)) };
    setErrors(errs);
    if (!c.success || !a.success) {
      setError(saved && !a.success ? "Este endereço salvo está incompleto. Cadastre um novo." : "Confira os campos destacados.");
      return;
    }
    setBusy(true);
    try {
      if (!saved && save && data) {
        await supabase.from("addresses").insert({ ...a.data, user_id: data.userId, is_default: data.addresses.length === 0 });
      }
      const r = await pay({ data: { items, address: a.data, customer: c.data, shipping: method } });
      if (r.ok) { window.location.href = r.url; return; }
      setError(ERR[r.error]);
    } catch {
      setError(ERR.provider);
    }
    setBusy(false);
  }

  if (items.length === 0) {
    return (
      <section className="container-site py-24 text-center">
        <h1 className="text-4xl">Seu carrinho está vazio</h1>
        <p className="mt-4 text-muted-foreground">Escolha seus produtos para finalizar a compra.</p>
        <Link to="/produtos" search={{}} className="btn-site mt-8">Ver produtos</Link>
      </section>
    );
  }

  return (
    <section className="container-site py-12 md:py-16">
      <p className="eyebrow">Checkout</p>
      <h1 className="mt-3 text-4xl md:text-5xl">Finalizar compra</h1>
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_400px]">
        <div className="space-y-6">
          <div className="card-site p-6 md:p-8">
            <h2 className="text-xl"><span className="text-primary">1.</span> Seus dados</h2>
            <p className="mt-1 text-sm text-muted-foreground">{data?.email}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="fullName">Nome completo</Label>
                <Input id="fullName" autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} className="h-11" />
                {errors["fullName"] && <p className="text-xs text-destructive">{errors["fullName"]}</p>}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Celular com DDD</Label>
                <Input id="phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="h-11" placeholder="(11) 90000-0000" />
                {errors["phone"] && <p className="text-xs text-destructive">{errors["phone"]}</p>}
              </div>
            </div>
          </div>

          <div className="card-site p-6 md:p-8">
            <h2 className="text-xl"><span className="text-primary">2.</span> Endereço de entrega</h2>
            <div className="mt-6 space-y-3" role="radiogroup" aria-label="Endereço de entrega">
              {data?.addresses.map((a) => (
                <label key={a.id} className={`flex cursor-pointer gap-3 rounded-xl border p-4 text-sm ${selected === a.id ? "border-primary bg-secondary" : "border-border"}`}>
                  <input type="radio" name="addr" checked={selected === a.id} onChange={() => setSelected(a.id)} className="mt-1 accent-primary" />
                  <span><strong className="block">{a.recipient}</strong><span className="text-muted-foreground">{formatAddress(a)}</span></span>
                </label>
              ))}
              {(data?.addresses.length ?? 0) > 0 && (
                <label className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm ${selected === "novo" ? "border-primary bg-secondary" : "border-border"}`}>
                  <input type="radio" name="addr" checked={selected === "novo"} onChange={() => setSelected("novo")} className="accent-primary" />
                  Entregar em outro endereço
                </label>
              )}
            </div>
            {selected === "novo" && (
              <div className="mt-6">
                <AddressForm value={draft} onChange={setDraft} errors={errors} />
                <label className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                  <input type="checkbox" checked={save} onChange={(e) => setSave(e.target.checked)} className="accent-primary" />
                  Salvar este endereço na minha conta
                </label>
              </div>
            )}
          </div>

          <div className="card-site p-6 md:p-8">
            <h2 className="text-xl"><span className="text-primary">3.</span> Frete</h2>
            {options.length === 0 ? (
              <p className="mt-2 text-sm text-muted-foreground">Informe o CEP de entrega para ver as opções de envio.</p>
            ) : (
              <div className="mt-4 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Opção de frete">
                {options.map((o) => (
                  <label key={o.method} className={`flex cursor-pointer gap-3 rounded-xl border p-4 text-sm ${method === o.method ? "border-primary bg-secondary" : "border-border"}`}>
                    <input type="radio" name="ship" checked={method === o.method} onChange={() => setMethod(o.method)} className="mt-1 accent-primary" />
                    <span><strong className="block">{o.label} · {formatPrice(o.price)}</strong><span className="text-muted-foreground">{o.days[0]} a {o.days[1]} dias úteis após o envio</span></span>
                  </label>
                ))}
              </div>
            )}
            <p className="mt-4 rounded-lg bg-secondary p-3 text-xs text-muted-foreground">{PRODUCTION_NOTICE}</p>
          </div>

          <div className="card-site p-6 md:p-8">
            <h2 className="text-xl"><span className="text-primary">4.</span> Pagamento</h2>
            <p className="mt-2 text-sm text-muted-foreground">Você será levado ao ambiente seguro do Mercado Pago para pagar com Pix, cartão de crédito (até 12x) ou boleto.</p>
          </div>
        </div>

        <aside className="card-site h-fit p-6 md:p-8 lg:sticky lg:top-28">
          <h2 className="text-xl">Resumo do pedido</h2>
          <ul className="mt-6 divide-y divide-border">
            {items.map((i) => {
              const p = getProduct(i.slug);
              if (!p) return null;
              return (
                <li key={`${i.slug}-${i.color}`} className="flex gap-3 py-3">
                  <img src={imageForColor(p, i.color)} alt="" className="h-16 w-14 rounded-lg object-cover" />
                  <div className="flex-1 text-sm">
                    <p className="font-medium">{p.name}</p>
                    <p className="text-muted-foreground">{i.qty}x{i.color ? ` · ${colors[i.color].name}` : ""}</p>
                  </div>
                  {p.price != null && <p className="text-sm">{formatPrice(p.price * i.qty)}</p>}
                </li>
              );
            })}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{total != null ? formatPrice(total) : "—"}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Frete</dt><dd>{ship ? formatPrice(ship.price) : "Informe o CEP"}</dd></div>
            <div className="flex justify-between pt-2 text-lg font-semibold"><dt>Total</dt><dd className="text-primary">{total != null ? formatPrice(total + (ship?.price ?? 0)) : "A combinar"}</dd></div>
          </dl>
          {total != null ? (
            <>
              <Button className="btn-site mt-6 h-auto w-full" disabled={busy || !ship} aria-describedby={!ship ? "shipping-required" : undefined} onClick={submit}>
                <Lock className="h-4 w-4" /> {busy ? "Abrindo pagamento…" : "Ir para o pagamento"}
              </Button>
              {!ship && <p id="shipping-required" className="mt-3 text-sm text-muted-foreground">Informe o CEP de entrega para calcular o frete e liberar o pagamento.</p>}
            </>
          ) : (
            <a href={whatsappLink("Olá, PRimtZ! Quero finalizar meu pedido.")} target="_blank" rel="noreferrer" className="btn-site mt-6 w-full">Finalizar pelo WhatsApp</a>
          )}
          {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
          <p className="mt-4 text-center text-xs text-muted-foreground">Pagamento processado pelo Mercado Pago. Não guardamos dados do seu cartão.</p>
        </aside>
      </div>
    </section>
  );
}
