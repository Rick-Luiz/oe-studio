// ============================================================================
// Catálogo da PRimtZ — ÚNICO lugar para cadastrar produtos, categorias e cores.
//
// • Novo produto: copie um bloco da lista `products` e edite os campos.
// • Nova categoria: adicione uma linha em `categories` (ela aparece no menu de
//   filtros, no rodapé e na página inicial automaticamente).
// • Nova cor: adicione uma linha em `colors`. Um produto só pode usar cores
//   cadastradas aqui — o site não aceita outras.
// • Campos opcionais (preço, links) ficam ocultos no site quando vazios.
// • Produtos de demonstração têm `example: true` e aparecem com o selo
//   "Exemplo". Ao cadastrar um produto real, remova essa linha.
// ============================================================================
import vaso from "@/assets/p-vaso.jpg";
import dragao from "@/assets/p-dragao.jpg";
import organizador from "@/assets/p-organizador.jpg";
import headset from "@/assets/p-headset.jpg";
import cabos from "@/assets/p-cabos.jpg";
import chaveiro from "@/assets/p-chaveiro.jpg";
import luminaria from "@/assets/p-luminaria.jpg";
import controle from "@/assets/p-controle.jpg";
import dragaoOliva from "@/assets/p-dragao-oliva.jpg";
import dragaoAreia from "@/assets/p-dragao-areia.jpg";
import cachepo from "@/assets/p-cachepo.jpg";
import suporteCelular from "@/assets/p-suporte-celular.jpg";

import mokiAzul from "@/assets/moki-azul.webp.asset.json";
import mokiRosa from "@/assets/moki-rosa.webp.asset.json";
import mokiDragao from "@/assets/moki-dragao.webp.asset.json";
import mokisColecao from "@/assets/mokis-colecao.webp.asset.json";
import luminariaDragao from "@/assets/luminaria-dragao.webp.asset.json";
import bonecoTorcedor from "@/assets/boneco-torcedor.webp.asset.json";
import imagemDevocional from "@/assets/imagem-devocional.webp.asset.json";

/* ---------------------------------- Categorias ---------------------------------- */
export const categories = [
  { slug: "mokis", name: "Mokis" },
  { slug: "utilitarios", name: "Utilitários" },
  { slug: "bonecos", name: "Bonecos" },
  { slug: "religiosos", name: "Religiosos" },
  { slug: "decoracao", name: "Decoração" },
  { slug: "organizacao", name: "Organização" },
  { slug: "acessorios", name: "Acessórios" },
  { slug: "personalizados", name: "Personalizados" },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

/* ------------------------------------ Cores ------------------------------------- */
/** `swatch` é a cor exibida na bolinha de amostra (código hexadecimal). */
export const colors = {
  branco: { name: "Branco", swatch: "#F1EEE7" },
  areia: { name: "Areia", swatch: "#D8C6A6" },
  bege: { name: "Bege", swatch: "#C9B391" },
  terracota: { name: "Terracota", swatch: "#B4664B" },
  oliva: { name: "Verde-oliva", swatch: "#6C7148" },
  cinza: { name: "Cinza", swatch: "#9A9893" },
  grafite: { name: "Grafite", swatch: "#4A4947" },
  preto: { name: "Preto", swatch: "#242423" },
} as const satisfies Record<string, { name: string; swatch: string }>;

export type ColorKey = keyof typeof colors;

/* ----------------------------------- Produto ------------------------------------ */
export interface Product {
  /** Endereço da página: /produto/<slug>. Use letras minúsculas e hífens. */
  slug: string;
  name: string;
  /** Frase curta exibida nos cartões do catálogo. */
  shortDescription: string;
  description: string;
  /** Preço em reais (ex.: 49.9). Deixe sem preencher para não exibir preço. */
  price?: number;
  category: CategorySlug;
  /** Ex.: "PLA", "PETG". */
  material: string;
  /** Ex.: "12 × 12 × 18 cm". */
  dimensions: string;
  /** Cores disponíveis — apenas chaves cadastradas em `colors`. */
  colors: ColorKey[];
  /** A primeira foto é a capa do produto. */
  images: string[];
  /** Foto da peça em cada cor (opcional). Ao escolher a cor, a foto muda. */
  colorImages?: Partial<Record<ColorKey, string>>;
  /** Link do anúncio deste produto na Shopee. */
  shopeeUrl?: string;
  /** Link do anúncio deste produto na TikTok Shop. */
  tiktokUrl?: string;
  mercadoLivreUrl?: string;
  /** Conceito sob consulta, sem compra direta. */
  inquiryOnly?: boolean;
  mokiMode?: "random" | "chosen";
  /** Exibir na seção "Produtos em destaque" da página inicial. */
  featured?: boolean;
  /** Produto de demonstração. Remova ao cadastrar o produto real. */
  example?: boolean;
}

/* ----------------------------------- Catálogo ----------------------------------- */
export const mokiPrices = { random: 20, chosen: 40 } as const;
export const mokiCover = mokisColecao.url;

/** As seis linhas principais; categorias antigas continuam disponíveis no catálogo. */
export const collections = [
  { slug: "mokis", path: "/mokis", name: "Mokis", description: "Monstrinhos em ovos para quebrar, descobrir e colecionar.", image: mokiCover },
  { slug: "utilitarios", path: "/utilitarios", name: "Utilitários", description: "Suportes, organizadores e pequenas soluções para o dia a dia.", image: suporteCelular },
  { slug: "bonecos", path: "/bonecos", name: "Bonecos", description: "Action figures, torcedores e personagens cheios de personalidade.", image: bonecoTorcedor.url },
  { slug: "personalizados", path: "/personalizados", name: "Personalizados", description: "Lembrancinhas, presentes e encomendas com a sua identidade.", image: chaveiro },
  { slug: "religiosos", path: "/religiosos", name: "Religiosos", description: "Imagens e peças de devoção para presentear e acolher.", image: imagemDevocional.url },
  { slug: "sua-ideia", path: "/sua-ideia", name: "Sua ideia", description: "Conte o que você imaginou. Vamos criar juntos.", image: luminariaDragao.url },
] as const;
export type CollectionSlug = (typeof collections)[number]["slug"];

export const customIdeas = [
  { name: "Para sua empresa", description: "Chaveiros com a logo, brindes e presentes para funcionários." },
  { name: "Para celebrar", description: "Lembrancinhas, porta-retratos temáticos e chaveiros de bailarina para aniversários." },
  { name: "Uma miniatura de você", description: "Bonecos de pessoas reais em versão estilizada ou realista, feitos sob encomenda." },
];

export const products: Product[] = [
  { slug: "moki-aleatorio", name: "Moki — Ovo Surpresa", shortDescription: "Quebre o ovo e descubra seu novo monstrinho.", description: "Um ovo para quebrar e revelar um Moki aleatório. Você recebe um monstrinho da coleção, sem escolher o modelo. Podem vir repetidos em compras de mais de um ovo. Imagens de conceito: modelos e acabamento finais serão confirmados antes do envio.", category: "mokis", material: "", dimensions: "", colors: [], images: [mokiCover], price: mokiPrices.random, mokiMode: "random", example: true },
  { slug: "moki-azul", name: "Moki Azul — Escolhido", shortDescription: "O pequeno monstrinho azul para sua coleção.", description: "Escolha o Moki Azul e receba este modelo dentro de um ovo para quebrar. Imagem de conceito; desenho e acabamento finais serão confirmados antes do envio.", category: "mokis", material: "", dimensions: "", colors: [], images: [mokiAzul.url], price: mokiPrices.chosen, mokiMode: "chosen", example: true },
  { slug: "moki-rosa", name: "Moki Rosa — Escolhido", shortDescription: "Um monstrinho rosa cheio de personalidade.", description: "Escolha o Moki Rosa e receba este modelo dentro de um ovo para quebrar. Imagem de conceito; desenho e acabamento finais serão confirmados antes do envio.", category: "mokis", material: "", dimensions: "", colors: [], images: [mokiRosa.url], price: mokiPrices.chosen, mokiMode: "chosen", example: true },
  { slug: "moki-dragao", name: "Moki Dragão — Escolhido", shortDescription: "Pequenas asas. Uma grande personalidade.", description: "Escolha o Moki Dragão e receba este modelo dentro de um ovo para quebrar. Imagem de conceito; desenho e acabamento finais serão confirmados antes do envio.", category: "mokis", material: "", dimensions: "", colors: [], images: [mokiDragao.url], price: mokiPrices.chosen, mokiMode: "chosen", example: true },
  { slug: "luminaria-bafo-de-dragao", name: "Luminária Bafo de Dragão", shortDescription: "Um dragão e uma chama que ilumina o ambiente.", description: "Uma luminária escultural com o dragão no alto e a luz dentro do seu bafo de fogo. Conceito ilustrativo para encomenda: tamanho, acabamento, iluminação e valor são combinados pelo WhatsApp.", category: "decoracao", material: "", dimensions: "", colors: [], images: [luminariaDragao.url], inquiryOnly: true, example: true },
  { slug: "boneco-torcedor", name: "Action Figure Torcedor", shortDescription: "Seu time, sua paixão, seu personagem.", description: "Boneco de torcedor em estilo musculoso, com uniforme e detalhes sob consulta. Imagem ilustrativa de um conceito original. Também recebemos ideias de personagens de anime e desenhos; a viabilidade é avaliada antes da encomenda.", category: "bonecos", material: "", dimensions: "", colors: [], images: [bonecoTorcedor.url], inquiryOnly: true, example: true },
  { slug: "imagem-nossa-senhora", name: "Imagem de Nossa Senhora", shortDescription: "Uma peça de devoção para um lugar especial.", description: "Imagem devocional de Nossa Senhora, com acabamento e tamanho sob consulta. A vela da imagem é apenas decorativa e não acompanha a peça. Imagem de conceito, não é fotografia do produto final.", category: "religiosos", material: "", dimensions: "", colors: [], images: [imagemDevocional.url], inquiryOnly: true, example: true },
  {
    slug: "vaso-organico",
    name: "Vaso Orgânico",
    shortDescription: "Formas fluidas que trazem movimento ao ambiente.",
    description:
      "Inspirado em formas naturais, o Vaso Orgânico tem curvas suaves que mudam com a luz ao longo do dia. Ideal para flores secas e arranjos decorativos.",
    category: "decoracao",
    material: "PLA",
    dimensions: "12 × 12 × 20 cm",
    colors: ["oliva", "areia", "terracota"],
    images: [vaso],
    featured: true,
    example: true,
    inquiryOnly: true, // sem preço real: pedido pelo WhatsApp
  },
  {
    slug: "dragao-articulado",
    name: "Dragão Articulado",
    shortDescription: "Uma escultura que se move, peça por peça.",
    description:
      "Chega já montado, com articulações que permitem posar o dragão de diferentes formas. Um objeto colecionável para estantes e mesas.",
    category: "decoracao",
    material: "PLA",
    dimensions: "30 × 8 × 6 cm",
    colors: ["grafite", "oliva", "areia"],
    images: [dragao],
    colorImages: { grafite: dragao, oliva: dragaoOliva, areia: dragaoAreia },
    featured: true,
    example: true,
    inquiryOnly: true, // sem preço real: pedido pelo WhatsApp
  },
  {
    slug: "organizador-de-mesa",
    name: "Organizador de Mesa",
    shortDescription: "Canetas, notas e pequenos itens no lugar certo.",
    description:
      "Compartimentos pensados para o dia a dia de trabalho, com linhas limpas que combinam com qualquer mesa.",
    category: "organizacao",
    material: "PLA",
    dimensions: "20 × 10 × 9 cm",
    colors: ["bege", "grafite", "branco"],
    images: [organizador],
    featured: true,
    example: true,
    inquiryOnly: true, // sem preço real: pedido pelo WhatsApp
  },
  {
    slug: "suporte-para-headset",
    name: "Suporte para Headset",
    shortDescription: "Seu fone sempre à mão, com elegância.",
    description:
      "Base estável e haste curva que protege a espuma do headset. Deixa a mesa organizada e valoriza o setup.",
    category: "acessorios",
    material: "PLA",
    dimensions: "12 × 10 × 26 cm",
    colors: ["preto", "grafite", "branco"],
    images: [headset],
    featured: true,
    example: true,
    inquiryOnly: true, // sem preço real: pedido pelo WhatsApp
  },
  {
    slug: "kit-organizador-de-cabos",
    name: "Kit Organizador de Cabos",
    shortDescription: "Fim dos cabos caindo da mesa.",
    description:
      "Conjunto de presilhas para prender e separar cabos na borda da mesa ou atrás de móveis.",
    category: "organizacao",
    material: "PLA",
    dimensions: "4 × 3 × 2 cm (cada presilha)",
    colors: ["oliva", "areia", "branco"],
    images: [cabos],
    example: true,
    inquiryOnly: true, // sem preço real: pedido pelo WhatsApp
  },
  {
    slug: "chaveiro-personalizado",
    name: "Chaveiro Personalizado",
    shortDescription: "Iniciais, nomes ou símbolos que são seus.",
    description:
      "Chaveiro feito sob medida com a letra, nome ou forma que você escolher. Ótimo para presentear.",
    category: "personalizados",
    material: "PLA",
    dimensions: "Até 6 × 3 cm",
    colors: ["oliva", "terracota", "areia", "preto"],
    images: [chaveiro],
    example: true,
    inquiryOnly: true, // sem preço real: pedido pelo WhatsApp
  },
  {
    slug: "luminaria-decorativa",
    name: "Luminária Decorativa",
    shortDescription: "Luz suave e acolhedora para qualquer canto.",
    description:
      "A cúpula ondulada difunde a luz de forma acolhedora, criando um clima calmo no ambiente.",
    category: "decoracao",
    material: "PLA",
    dimensions: "16 × 16 × 24 cm",
    colors: ["branco", "areia"],
    images: [luminaria],
    example: true,
    inquiryOnly: true, // sem preço real: pedido pelo WhatsApp
  },
  {
    slug: "suporte-para-controle",
    name: "Suporte para Controle",
    shortDescription: "Um lugar certo para o controle do videogame.",
    description:
      "Suporte firme que mantém o controle em pé e à vista, deixando o espaço de jogo mais organizado.",
    category: "acessorios",
    material: "PLA",
    dimensions: "10 × 8 × 12 cm",
    colors: ["preto", "grafite"],
    images: [controle],
    example: true,
    inquiryOnly: true, // sem preço real: pedido pelo WhatsApp
  },
  {
    slug: "cachepo-geometrico",
    name: "Cachepô Geométrico",
    shortDescription: "Facetas que valorizam suculentas e pequenas plantas.",
    description:
      "Cachepô de faces geométricas com acabamento fosco. Perfeito para suculentas, cactos e mudas pequenas em mesas e prateleiras.",
    category: "decoracao",
    material: "PLA",
    dimensions: "11 × 11 × 9 cm",
    colors: ["terracota"],
    images: [cachepo],
    example: true,
    inquiryOnly: true, // sem preço real: pedido pelo WhatsApp
  },
  {
    slug: "suporte-para-celular",
    name: "Suporte para Celular",
    shortDescription: "Seu celular em pé, no ângulo certo.",
    description:
      "Suporte de mesa com inclinação confortável para chamadas de vídeo, receitas ou acompanhar notificações enquanto trabalha.",
    category: "acessorios",
    material: "PLA",
    dimensions: "8 × 9 × 11 cm",
    colors: ["branco"],
    images: [suporteCelular],
    example: true,
    inquiryOnly: true, // sem preço real: pedido pelo WhatsApp
  },
];

/* --------------------------- Funções auxiliares (não editar) --------------------------- */
export const categoryName = (slug: string) =>
  categories.find((c) => c.slug === slug)?.name ?? slug;

/** Filtros do catálogo: as linhas oficiais da PRimtZ. */
export const catalogFilters = collections.filter((c) => c.slug !== "sua-ideia");

export const isCategory = (slug: string): slug is CategorySlug =>
  catalogFilters.some((c) => c.slug === slug);

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const featuredProducts = () => products.filter((p) => p.featured);

export const formatPrice = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/** Foto da peça na cor escolhida; sem foto cadastrada para a cor, usa a capa. */
export const imageForColor = (p: Pick<Product, "images" | "colorImages">, color?: string | null) =>
  (color && p.colorImages?.[color as ColorKey]) || p.images[0];

/** Preço formatado, ou `null` quando o produto não tem preço definido. */
export const displayPrice = (p: Pick<Product, "price">): string | null =>
  typeof p.price === "number" && Number.isFinite(p.price) && p.price > 0
    ? formatPrice(p.price)
    : null;

/** Cores do produto já resolvidas a partir do cadastro de cores (ignora chaves desconhecidas). */
export const productColors = (p: Pick<Product, "colors">) =>
  Array.from(new Set(p.colors))
    .filter((key): key is ColorKey => key in colors)
    .map((key) => ({ key, ...colors[key] }));

const isWebLink = (href?: string): href is string => {
  if (!href) return false;
  try {
    const url = new URL(href);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
};

export type BuyLink = { channel: "shopee" | "tiktok" | "mercadolivre"; label: string; href: string };

/** Botões de compra do produto: apenas marketplaces com link válido cadastrado. */
export const buyLinks = (p: Pick<Product, "shopeeUrl" | "tiktokUrl" | "mercadoLivreUrl">): BuyLink[] => {
  const links: BuyLink[] = [];
  if (isWebLink(p.shopeeUrl)) links.push({ channel: "shopee", label: "Comprar na Shopee", href: p.shopeeUrl });
  if (isWebLink(p.tiktokUrl)) links.push({ channel: "tiktok", label: "Comprar na TikTok Shop", href: p.tiktokUrl });
  if (isWebLink(p.mercadoLivreUrl)) links.push({ channel: "mercadolivre", label: "Comprar no Mercado Livre", href: p.mercadoLivreUrl });
  return links;
};

/** Especificações exibidas na página do produto: só material e tamanho (vazios ficam de fora). */
export const productSpecs = (p: Pick<Product, "material" | "dimensions">) =>
  [
    { label: "Material", value: p.material },
    { label: "Tamanho", value: p.dimensions },
  ].filter((d): d is { label: string; value: string } => Boolean(d.value?.trim()));

const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Busca por nome, descrição, material, categoria e cores (ignora acentos). */
export const matchesSearch = (p: Product, term: string) => {
  const t = normalize(term.trim());
  if (!t) return true;
  const haystack = [
    p.name,
    p.shortDescription,
    p.description,
    p.material,
    categoryName(p.category),
    ...productColors(p).map((c) => c.name),
  ].join(" ");
  return normalize(haystack).includes(t);
};

/** Linha oficial de cada produto; decorações antigas ficam só no catálogo geral. */
export const productCollection = (p: Product) => {
  const slug = p.slug === "luminaria-bafo-de-dragao"
    ? "personalizados"
    : p.category === "organizacao" || p.category === "acessorios"
      ? "utilitarios"
      : p.category;
  return collections.find((c) => c.slug === slug);
};

export const matchesCategory = (p: Product, slug: string) => productCollection(p)?.slug === slug;
export const collectionProducts = (slug: CollectionSlug) => products.filter((p) => matchesCategory(p, slug));
export const chosenMokis = () => products.filter((p) => p.mokiMode === "chosen");
export const randomMoki = () => products.find((p) => p.mokiMode === "random");
