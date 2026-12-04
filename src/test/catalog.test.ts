import { describe, expect, it } from "vitest";
import {
  buyLinks,
  categories,
  colors,
  collectionProducts,
  displayPrice,
  getProduct,
  imageForColor,
  matchesSearch,
  productColors,
  productCollection,
  productSpecs,
  products,
  type Product,
} from "@/data/products";

const base: Product = {
  slug: "teste",
  name: "Peça Teste",
  shortDescription: "Curta",
  description: "Longa",
  category: "decoracao",
  material: "PETG",
  dimensions: "10 × 10 × 10 cm",
  colors: ["areia"],
  images: ["/x.jpg"],
};

describe("Preço", () => {
  it("fica oculto quando não está definido", () => {
    expect(displayPrice(base)).toBeNull();
    expect(displayPrice({ price: 0 })).toBeNull();
  });
  it("aparece em reais quando definido", () => {
    expect(displayPrice({ price: 49.9 })).toMatch(/R\$\s?49,90/);
  });
});

describe("Botões de compra", () => {
  it("não aparecem sem links cadastrados", () => {
    expect(buyLinks({ shopeeUrl: "" })).toEqual([]);
  });
  it("mostram apenas o marketplace cadastrado, apontando para o anúncio do produto", () => {
    const links = buyLinks({ tiktokUrl: "https://shop.tiktok.com/view/product/123" });
    expect(links).toHaveLength(1);
    expect(links[0]).toMatchObject({ channel: "tiktok", href: "https://shop.tiktok.com/view/product/123" });
  });
  it("ignoram links inválidos", () => {
    expect(buyLinks({ shopeeUrl: "em breve" })).toEqual([]);
  });
});

describe("Cores", () => {
  it("só exibe cores cadastradas, sem repetir", () => {
    const list = productColors({ colors: ["areia", "areia", "inexistente" as never] });
    expect(list.map((c) => c.key)).toEqual(["areia"]);
  });
  it("todos os produtos usam apenas cores cadastradas", () => {
    for (const p of products) for (const c of p.colors) expect(colors).toHaveProperty(c);
  });
});

describe("Foto por cor", () => {
  it("mostra a foto da cor escolhida quando cadastrada", () => {
    const p = { images: ["/capa.jpg"], colorImages: { oliva: "/verde.jpg" } };
    expect(imageForColor(p, "oliva")).toBe("/verde.jpg");
  });
  it("usa a capa quando a cor não tem foto ou nenhuma cor foi escolhida", () => {
    const p = { images: ["/capa.jpg"], colorImages: { oliva: "/verde.jpg" } };
    expect(imageForColor(p, "areia")).toBe("/capa.jpg");
    expect(imageForColor(p, null)).toBe("/capa.jpg");
  });
  it("fotos por cor só usam cores do próprio produto", () => {
    for (const p of products) for (const c of Object.keys(p.colorImages ?? {})) expect(p.colors).toContain(c);
  });
});

describe("Catálogo", () => {
  it("cada produto tem endereço único e categoria existente", () => {
    const slugs = products.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const cats = categories.map((c) => c.slug) as string[];
    for (const p of products) expect(cats).toContain(p.category);
  });
  it("especificações mostram só material e tamanho", () => {
    expect(productSpecs(base).map((s) => s.label)).toEqual(["Material", "Tamanho"]);
  });
  it("busca encontra por cor e material, ignorando acentos", () => {
    expect(matchesSearch(base, "areia")).toBe(true);
    expect(matchesSearch(base, "petg")).toBe(true);
    expect(matchesSearch(base, "decoracao")).toBe(true);
    expect(matchesSearch(base, "grafite")).toBe(false);
  });
  it("mantém decorações antigas fora de Personalizados", () => {
    const slugs = collectionProducts("personalizados").map((p) => p.slug);
    expect(slugs).toContain("chaveiro-personalizado");
    expect(slugs).toContain("luminaria-bafo-de-dragao");
    for (const slug of ["vaso-organico", "dragao-articulado", "cachepo-geometrico", "luminaria-decorativa"]) {
      expect(slugs).not.toContain(slug);
    }
  });
  it("leva cada breadcrumb a uma linha oficial ou ao catálogo geral", () => {
    expect(productCollection(getProduct("suporte-para-celular")!)?.path).toBe("/utilitarios");
    expect(productCollection(getProduct("luminaria-bafo-de-dragao")!)?.path).toBe("/personalizados");
    expect(productCollection(getProduct("vaso-organico")!)).toBeUndefined();
  });
});
