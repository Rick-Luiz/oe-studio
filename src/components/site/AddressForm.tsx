import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatCep, UFS } from "@/lib/address";

export type AddressDraft = { recipient: string; cep: string; street: string; number: string; complement: string; district: string; city: string; state: string };
export const emptyAddress: AddressDraft = { recipient: "", cep: "", street: "", number: "", complement: "", district: "", city: "", state: "" };

export function AddressForm({ value, onChange, errors }: { value: AddressDraft; onChange: (v: AddressDraft) => void; errors: Record<string, string> }) {
  const [looking, setLooking] = useState(false);
  const set = (k: keyof AddressDraft, v: string) => onChange({ ...value, [k]: v });

  async function lookup(cep: string) {
    const d = cep.replace(/\D/g, "");
    if (d.length !== 8) return;
    setLooking(true);
    try {
      const r = await fetch(`https://viacep.com.br/ws/${d}/json/`);
      const j = (await r.json()) as { erro?: boolean; logradouro?: string; bairro?: string; localidade?: string; uf?: string };
      if (!j.erro) onChange({ ...value, cep: formatCep(d), street: j.logradouro || value.street, district: j.bairro || value.district, city: j.localidade || value.city, state: j.uf || value.state });
    } catch { /* preenche manualmente */ }
    setLooking(false);
  }

  const field = (k: keyof AddressDraft, label: string, props: Record<string, unknown> = {}, cls = "") => (
    <div className={`space-y-1.5 ${cls}`}>
      <Label htmlFor={`addr-${k}`}>{label}</Label>
      <Input id={`addr-${k}`} value={value[k]} onChange={(e) => set(k, e.target.value)} className="h-11" aria-invalid={!!errors[k]} {...props} />
      {errors[k] && <p className="text-xs text-destructive">{errors[k]}</p>}
    </div>
  );

  return (
    <div className="grid gap-4 sm:grid-cols-6">
      {field("recipient", "Quem vai receber", { autoComplete: "name" }, "sm:col-span-6")}
      <div className="space-y-1.5 sm:col-span-2">
        <Label htmlFor="addr-cep">CEP</Label>
        <Input id="addr-cep" inputMode="numeric" autoComplete="postal-code" value={value.cep} className="h-11" aria-invalid={!!errors["cep"]}
          onChange={(e) => { const v = formatCep(e.target.value); set("cep", v); if (v.replace(/\D/g, "").length === 8) lookup(v); }} />
        {looking ? <p className="text-xs text-muted-foreground">Buscando endereço…</p> : errors["cep"] && <p className="text-xs text-destructive">{errors["cep"]}</p>}
      </div>
      {field("street", "Rua", { autoComplete: "address-line1" }, "sm:col-span-4")}
      {field("number", "Número", {}, "sm:col-span-2")}
      {field("complement", "Complemento (opcional)", {}, "sm:col-span-4")}
      {field("district", "Bairro", {}, "sm:col-span-2")}
      {field("city", "Cidade", { autoComplete: "address-level2" }, "sm:col-span-3")}
      <div className="space-y-1.5 sm:col-span-1">
        <Label htmlFor="addr-state">UF</Label>
        <select id="addr-state" value={value.state} onChange={(e) => set("state", e.target.value)} className="h-11 w-full rounded-md border border-input bg-background px-2 text-sm">
          <option value="">—</option>
          {UFS.map((u) => <option key={u} value={u}>{u}</option>)}
        </select>
        {errors["state"] && <p className="text-xs text-destructive">{errors["state"]}</p>}
      </div>
    </div>
  );
}
