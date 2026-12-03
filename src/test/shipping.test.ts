import { describe, expect, it } from "vitest";
import { quoteShipping, shippingOptions } from "@/lib/shipping";
import { addToCart } from "@/lib/cart-logic";
import { products } from "@/data/products";

describe("frete", () => {
  it("Guarulhos e capital: econômico R$ 12, expresso R$ 16", () => {
    expect(quoteShipping("07242-150", "SP", "economico")?.price).toBe(12);
    expect(quoteShipping("01310100", "SP", "expresso")?.price).toBe(16);
  });
  it("interior de SP", () => expect(quoteShipping("13010000", "SP", "economico")?.price).toBe(16));
  it("Sudeste, Sul/CO, Nordeste e Norte", () => {
    expect(quoteShipping("20040000", "RJ", "expresso")?.price).toBe(32);
    expect(quoteShipping("80010000", "PR", "economico")?.price).toBe(26);
    expect(quoteShipping("40010000", "BA", "expresso")?.price).toBe(54);
    expect(quoteShipping("69010000", "AM", "economico")?.days).toEqual([10, 18]);
  });
  it("CEP inválido não tem opções", () => expect(shippingOptions("123")).toEqual([]));
});

describe("compra online", () => {
  it("só Mokis podem ir ao carrinho", () => {
    const buyable = products.filter((p) => addToCart([], p.slug, p.colors[0] ?? null).length > 0);
    expect(buyable.every((p) => p.category === "mokis")).toBe(true);
    expect(buyable.length).toBe(4);
  });
});
