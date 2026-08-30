export interface BrandConfig {
  brandName: string;
  tagline: string;
  subtagline: string;
  description: string;
  heroHeadline: string;
  heroSubheadline: string;
  artisanBadge: string;
  motherName: string;
  fatherName: string;
  city: string;
  addressNote: string;
  openingHours: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  whatsappMessage: string;
  whatsappUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  coupleImage: string;
  coupleBrandingImage: string;
}

const rawWhatsappNumber = "5511999999999";
const defaultMessage = "Olá! Conheci a Carreno Doces Finos pelo site e gostaria de fazer uma encomenda com vocês. 🍰";

export const brandConfig: BrandConfig = {
  brandName: "Carreno Doces Finos",
  tagline: "O doce dos doces. O aconchego da simplicidade.",
  subtagline: "Doces artesanais • Feitos com carinho",
  description: "Bolos, trufas, bolos de pote e pães artesanais preparados com cuidado de família para transformar momentos simples em lembranças inesquecíveis.",
  heroHeadline: "O sabor de um sonho feito em casa.",
  heroSubheadline: "Bolos, trufas e doces preparados com cuidado, para transformar momentos simples em momentos especiais.",
  artisanBadge: "DOCES ARTESANAIS • RECEITAS DE FAMÍLIA",
  // Nomes dos fundadores (placeholders configuráveis conforme solicitado)
  motherName: "Dona Maria",
  fatherName: "Seu Carlos",
  city: "São Paulo, SP",
  addressNote: "Produção artesanal sob encomenda • Retirada & Entregas agendadas",
  openingHours: "Terça a Domingo: das 09h às 19h",
  whatsappNumber: rawWhatsappNumber,
  whatsappDisplay: "(11) 99999-9999",
  whatsappMessage: defaultMessage,
  whatsappUrl: `https://wa.me/${rawWhatsappNumber}?text=${encodeURIComponent(defaultMessage)}`,
  instagramHandle: "@carrenodocesfinos",
  instagramUrl: "https://instagram.com/carrenodocesfinos",
  coupleImage: "/images/couple.jpg",
  coupleBrandingImage: "/images/couple-branding.jpg",
};

export const getCustomWhatsappUrl = (productOrContext?: string): string => {
  const text = productOrContext
    ? `Olá! Gostaria de encomendar ou tirar dúvidas sobre: ${productOrContext} 🍰`
    : brandConfig.whatsappMessage;
  return `https://wa.me/${brandConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
};
