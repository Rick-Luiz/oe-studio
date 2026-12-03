// Configurações da marca — edite aqui os links e contatos.
// Deixe o campo vazio ("") para esconder o botão correspondente no site.
export const brand = {
  name: "PRimtZ",
  tagline: "Decoração, acessórios e presentes com personalidade",
  email: "primtzlab@gmail.com",
  /** Número com DDI e DDD, só dígitos. Ex.: "5511999999999" */
  whatsapp: "5511978235579",
  instagram: "",
  shopee: "",
  tiktokShop: "",
  mercadoLivre: "",
};

export function whatsappLink(message = "Olá, PRimtZ! Gostaria de saber mais.") {
  if (!brand.whatsapp) return "";
  return `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`;
}
