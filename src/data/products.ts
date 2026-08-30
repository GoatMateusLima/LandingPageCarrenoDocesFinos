export interface Product {
  id: string;
  name: string;
  category: "bolos" | "trufas" | "pote" | "paes" | "doces";
  categoryLabel: string;
  description: string;
  details?: string;
  tag?: string;
  image: string;
  isFeatured?: boolean;
}

export const productCategories = [
  { id: "todos", label: "Todos os Doces" },
  { id: "bolos", label: "Bolos da Casa" },
  { id: "trufas", label: "Trufas Artesanais" },
  { id: "pote", label: "Bolos de Pote" },
  { id: "paes", label: "Pães Caseiros" },
  { id: "doces", label: "Doces Especiais" },
] as const;

export const products: Product[] = [
  {
    id: "bolo-chocolate-afeto",
    name: "Bolo de Chocolate da Casa",
    category: "bolos",
    categoryLabel: "Bolo da Casa",
    description: "Massa fofinha com cacau nobre, recheio cremoso e cobertura acetinada que lembra tarde de domingo.",
    details: "Feito à mão • Forma aro 20cm (serve até 12 fatias)",
    tag: "Receita Especial",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
    isFeatured: true,
  },
  {
    id: "trufas-tradicionais-artesanais",
    name: "Trufas Feitas à Mão",
    category: "trufas",
    categoryLabel: "Trufas Artesanais",
    description: "Pequenos pedaços de felicidade moldados à mão com ganache aveludada e toque suave de cacau.",
    details: "Caixas artesanais com 6, 12 ou 24 unidades",
    tag: "O Favorito Dele",
    image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=900&q=80",
    isFeatured: true,
  },
  {
    id: "bolo-cenoura-brigadeiro",
    name: "Bolo de Cenoura com Brigadeiro Puxa",
    category: "bolos",
    categoryLabel: "Bolo da Casa",
    description: "Cenoura fresca batida na hora com aquela calda de brigadeiro de panela que transborda carinho.",
    details: "Perfeito para o café da tarde em família",
    image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "bolo-pote-ninho-morango",
    name: "Bolo de Pote Ninho & Geleia Caseira",
    category: "pote",
    categoryLabel: "Bolo de Pote",
    description: "Camadas generosas de pão de ló macio, creme de leite ninho e geleia de morango reduzida no fogão.",
    details: "Pote de vidro 240ml com colher de madeira",
    tag: "Feito para Colher",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=900&q=80",
    isFeatured: false,
  },
  {
    id: "trufas-cafe-caramelo",
    name: "Trufas de Caramelo Toffee & Flor de Sal",
    category: "trufas",
    categoryLabel: "Trufas Artesanais",
    description: "Casquinha de chocolate meio amargo que quebra na boca revelando caramelo artesanal cozido lentamente.",
    details: "Finalizadas com pitada de flor de sal",
    image: "https://images.unsplash.com/photo-1548848221-0c2e497ed557?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "pao-artesanal-fermentacao-lenta",
    name: "Pão Caseiro de Fermentação Lenta",
    category: "paes",
    categoryLabel: "Pão Caseiro",
    description: "Casca rústica dourada, miolo macio e o aroma irresistível de pão saindo quente do forno caseiro.",
    details: "Farinha selecionada • Assado na manhã da entrega",
    tag: "Fornada Limitada",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "doce-leite-artesanal",
    name: "Doce de Leite na Panela de Cobre",
    category: "doces",
    categoryLabel: "Doces Especiais",
    description: "Receita clássica apurada com paciência por horas até atingir textura aveludada e tom âmbar.",
    details: "Vidro hermético 300g",
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "bolo-pote-prestigio",
    name: "Bolo de Pote Prestígio Cremoso",
    category: "pote",
    categoryLabel: "Bolo de Pote",
    description: "Coco fresco ralado cozido em leite condensado com bolo de cacau úmido e ganache escura.",
    details: "Pote de vidro 240ml",
    image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=900&q=80",
  },
];
