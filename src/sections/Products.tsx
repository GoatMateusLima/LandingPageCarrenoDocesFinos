import React, { useState } from "react";
import { products, productCategories } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { SectionLabel } from "../components/SectionLabel";
import { brandConfig } from "../config/brand";
import { Button } from "../components/Button";

export const Products: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("todos");

  const filteredProducts =
    activeCategory === "todos"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section id="produtos" className="py-20 sm:py-28 bg-[#F7F1E5]/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho da Seção */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <SectionLabel>Feitos para Adoçar o Seu Dia</SectionLabel>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#2C1B15] font-normal mt-3 mb-4">
            Nossas Receitas Artesanais
          </h2>
          <p className="text-[#4A2C20]/80 text-sm sm:text-base font-light leading-relaxed">
            Cada fornada é preparada com tempo, carinho e ingredientes de verdade.
            Sem processos industriais: o mesmo sabor que sai da nossa mesa.
          </p>
        </div>

        {/* Abas de Categoria */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {productCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium tracking-wider transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-[#4A2C20] text-[#FFFDF8] shadow-sm"
                    : "bg-[#FFFDF8] text-[#4A2C20]/80 hover:bg-[#EFE8D8] border border-[#B9824A]/20"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Grid Editorial de Produtos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Rodapé da Seção com Pedidos Personalizados */}
        <div className="mt-16 text-center bg-[#FFFDF8] p-8 sm:p-10 rounded-3xl border border-[#B9824A]/25 max-w-3xl mx-auto shadow-xs">
          <h3 className="font-serif text-2xl text-[#2C1B15] mb-2 font-medium">
            Procura uma encomenda especial ou sabor sob medida?
          </h3>
          <p className="text-sm text-[#4A2C20]/80 font-light mb-6">
            Adoramos preparar doces para aniversários, reuniões de família e lembranças de momentos importantes.
          </p>
          <Button
            variant="primary"
            size="md"
            href={brandConfig.whatsappUrl}
            withWhatsappIcon
          >
            Falar com a gente no WhatsApp
          </Button>
        </div>

      </div>
    </section>
  );
};
