import { describe, expect, it } from "vitest";
import { buyLinks, chosenMokis, collectionProducts, getProduct, randomMoki } from "@/data/products";
import { addToCart, cartTotal, parseCart, paymentLines } from "@/lib/cart-logic";
import { brand } from "@/config/brand";

describe("Mokis", () => {
  it("cobra R$ 20 pelo Moki aleatório", () => {
    expect(randomMoki()?.price).toBe(20);
    const cart = addToCart([], "moki-aleatorio", null);
    expect(cartTotal(cart)).toBe(20);
    expect(paymentLines(cart)).toEqual([{ id: "moki-aleatorio", title: "Moki — Ovo Surpresa", quantity: 1, unit_price: 20, currency_id: "BRL" }]);
  });
  it("cobra R$ 40 por cada Moki escolhido, mais que o aleatório", () => {
    const models = chosenMokis();
    expect(models.length).toBeGreaterThan(0);
    for (const model of models) {
      expect(model.price).toBe(40);
      expect(model.price).toBeGreaterThan(randomMoki()?.price ?? Infinity);
      const cart = addToCart([], model.slug, null);
      expect(cartTotal(cart)).toBe(40);
      expect(paymentLines(cart)?.[0]?.id).toBe(model.slug);
    }
  });
  it("preserva a escolha e o aleatório como itens distintos no carrinho salvo", () => {
    const cart = addToCart(addToCart([], "moki-aleatorio", null), "moki-dragao", null);
    expect(parseCart(JSON.stringify(cart))).toEqual([{ slug: "moki-aleatorio", color: null, qty: 1 }, { slug: "moki-dragao", color: null, qty: 1 }]);
    expect(cartTotal(cart)).toBe(60);
    expect(paymentLines(cart)?.map((line) => line.id)).toEqual(["moki-aleatorio", "moki-dragao"]);
  });
  it("mantém os utilitários existentes e os produtos de demonstração", () => {
    expect(collectionProducts("utilitarios").map((p) => p.slug)).toContain("suporte-para-celular");
    expect(getProduct("vaso-organico")?.example).toBe(true);
    expect(getProduct("kit-organizador-de-cabos")).toBeDefined();
  });
  it("conceitos sob consulta não podem entrar no carrinho", () => {
    for (const slug of ["luminaria-bafo-de-dragao", "boneco-torcedor", "imagem-nossa-senhora"]) {
      expect(getProduct(slug)?.inquiryOnly).toBe(true);
      expect(addToCart([], slug, null)).toEqual([]);
    }
  });
  it("permite link individual do Mercado Livre, sem inventar links", () => {
    expect(buyLinks({ mercadoLivreUrl: "" })).toEqual([]);
    expect(buyLinks({ mercadoLivreUrl: "https://produto.mercadolivre.com.br/MLB-123" })).toEqual([{ channel: "mercadolivre", label: "Comprar no Mercado Livre", href: "https://produto.mercadolivre.com.br/MLB-123" }]);
  });
  it("não direciona para lojas inexistentes enquanto os canais estão em breve", () => {
    expect(brand.shopee).toBe("");
    expect(brand.tiktokShop).toBe("");
    expect(brand.mercadoLivre).toBe("");
  });
});