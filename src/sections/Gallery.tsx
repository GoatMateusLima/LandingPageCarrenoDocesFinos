import React from "react";
import { SectionLabel } from "../components/SectionLabel";
import { brandConfig } from "../config/brand";

interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  aspectClass: string;
}

export const Gallery: React.FC = () => {
  const galleryItems: GalleryItem[] = [
    {
      src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
      alt: "Bolo de chocolate artesanal",
      caption: "Bolo de Chocolate da Casa",
      aspectClass: "md:col-span-2 aspect-[16/10]",
    },
    {
      src: brandConfig.coupleImage,
      alt: "O casal preparando o sonho da Carreno Doces Finos",
      caption: "O Casal Fundador",
      aspectClass: "md:col-span-1 aspect-[4/5]",
    },
    {
      src: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80",
      alt: "Trufas artesanais enroladas à mão",
      caption: "Trufas Enroladas à Mão",
      aspectClass: "md:col-span-1 aspect-square",
    },
    {
      src: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80",
      alt: "Bolos de pote artesanais de colher",
      caption: "Bolos de Pote",
      aspectClass: "md:col-span-1 aspect-square",
    },
    {
      src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
      alt: "Pão artesanal rústico",
      caption: "Fornada Caseira",
      aspectClass: "md:col-span-1 aspect-square",
    },
    {
      src: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80",
      alt: "Embalagens e caixas de presentes preparadas com carinho",
      caption: "Embalado com Carinho",
      aspectClass: "md:col-span-2 aspect-[16/9]",
    },
    {
      src: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80",
      alt: "Ingredientes selecionados na bancada de madeira",
      caption: "Ingredientes Puros & Frescos",
      aspectClass: "md:col-span-1 aspect-[4/5]",
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#F7F1E5]/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <SectionLabel>Mesa & Memórias</SectionLabel>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#2C1B15] font-normal mt-3 mb-4">
            Retratos da Nossa Cozinha
          </h2>
          <p className="text-[#4A2C20]/80 text-sm sm:text-base font-light leading-relaxed">
            Um olhar sincero sobre como cada ingrediente, embalagem e receita ganha vida
            na nossa rotina artesanal.
          </p>
        </div>

        {/* Grid Editorial Variado */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#B9824A]/25 bg-[#F7F1E5] shadow-xs ${item.aspectClass}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1B15]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 sm:p-5">
                <span className="text-xs sm:text-sm font-serif text-[#FFFDF8] tracking-wide">
                  {item.caption}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
