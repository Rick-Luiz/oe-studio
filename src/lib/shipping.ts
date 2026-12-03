// Tabela de frete a partir do CEP de origem 07242-150 (Guarulhos/SP).
// Caixa de até 20 × 20 cm e até 300 g. Edite valores e prazos aqui.
export const ORIGIN_CEP = "07242150";

export type ShippingMethod = "economico" | "expresso";
type Rate = { price: number; days: [number, number] };
type Region = { name: string; economico: Rate; expresso: Rate };

export const REGIONS = {
  gsp: { name: "Grande São Paulo", economico: { price: 12, days: [2, 4] }, expresso: { price: 16, days: [1, 2] } },
  spInterior: { name: "Interior de SP", economico: { price: 16, days: [3, 6] }, expresso: { price: 22, days: [2, 3] } },
  sudeste: { name: "Sudeste", economico: { price: 21, days: [5, 8] }, expresso: { price: 32, days: [2, 4] } },
  sulCo: { name: "Sul e Centro-Oeste", economico: { price: 26, days: [6, 10] }, expresso: { price: 42, days: [3, 5] } },
  nordeste: { name: "Nordeste", economico: { price: 32, days: [8, 14] }, expresso: { price: 54, days: [4, 7] } },
  norte: { name: "Norte", economico: { price: 38, days: [10, 18] }, expresso: { price: 68, days: [5, 9] } },
} as const satisfies Record<string, Region>;

const NORTE = ["AC", "AP", "AM", "PA", "RO", "RR", "TO"];
const NORDESTE = ["AL", "BA", "CE", "MA", "PB", "PE", "PI", "RN", "SE"];
const SUL_CO = ["PR", "SC", "RS", "GO", "MT", "MS", "DF"];

/** Região de entrega pelo CEP (e estado, quando informado). */
export function regionFor(cep: string, state?: string): Region | null {
  const d = cep.replace(/\D/g, "");
  if (d.length !== 8) return null;
  const n = Number(d.slice(0, 5));
  if (n >= 1000 && n <= 9999) return REGIONS.gsp; // 01000–09999: capital e Grande SP
  if (n >= 10000 && n <= 19999) return REGIONS.spInterior;
  const uf = (state ?? "").toUpperCase();
  if (NORTE.includes(uf)) return REGIONS.norte;
  if (NORDESTE.includes(uf)) return REGIONS.nordeste;
  if (SUL_CO.includes(uf)) return REGIONS.sulCo;
  if (["RJ", "MG", "ES"].includes(uf)) return REGIONS.sudeste;
  // Sem estado: faixas de CEP dos Correios.
  const p = Number(d[0]);
  if (p === 2 || p === 3) return REGIONS.sudeste;
  if (p === 4 || p === 5) return REGIONS.nordeste;
  if (p === 6) return REGIONS.norte;
  if (p >= 7) return REGIONS.sulCo;
  return null;
}

export type ShippingOption = { method: ShippingMethod; label: string; price: number; days: [number, number] };

export function shippingOptions(cep: string, state?: string): ShippingOption[] {
  const r = regionFor(cep, state);
  if (!r) return [];
  return [
    { method: "economico", label: "Econômico", ...r.economico, days: [...r.economico.days] },
    { method: "expresso", label: "Expresso", ...r.expresso, days: [...r.expresso.days] },
  ];
}

export const quoteShipping = (cep: string, state: string | undefined, method: ShippingMethod) =>
  shippingOptions(cep, state).find((o) => o.method === method) ?? null;

export const PRODUCTION_NOTICE = "Peça feita sob encomenda: prazo de produção de 2 a 5 dias úteis após a confirmação + prazo de envio.";
