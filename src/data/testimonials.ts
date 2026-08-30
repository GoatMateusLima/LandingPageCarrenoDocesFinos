export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  occasion: string;
  favoriteItem?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "depoimento-1",
    quote: "Tem gosto de bolo feito pela minha avó num domingo à tarde. A massa é macia e o recheio não é enjoativo.",
    author: "Mariana S.",
    occasion: "Encomenda para aniversário em família",
    favoriteItem: "Bolo de Chocolate da Casa",
  },
  {
    id: "depoimento-2",
    quote: "As trufas são um espetáculo à parte. Você morde e sente a qualidade do chocolate de verdade. Foi impossível comer só um.",
    author: "Rodrigo M.",
    occasion: "Presente especial",
    favoriteItem: "Trufas Feitas à Mão",
  },
  {
    id: "depoimento-3",
    quote: "O bolo estava simplesmente maravilhoso. Dá para sentir no primeiro pedaço que tudo foi feito com paciência e carinho.",
    author: "Camila F.",
    occasion: "Café da tarde no trabalho",
    favoriteItem: "Bolo de Cenoura com Brigadeiro",
  },
  {
    id: "depoimento-4",
    quote: "O bolo de pote tem sabor de receita de casa, sem conservantes artificiais. É o tipo de comida que abraça a gente.",
    author: "Lucas P.",
    occasion: "Sobremesa de fim de semana",
    favoriteItem: "Bolo de Pote Ninho & Morango",
  },
];
