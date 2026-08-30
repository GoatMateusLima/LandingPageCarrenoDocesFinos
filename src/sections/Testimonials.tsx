import React from "react";
import { testimonials } from "../data/testimonials";
import { SectionLabel } from "../components/SectionLabel";
import { Quote } from "lucide-react";

export const Testimonials: React.FC = () => {
  return (
    <section id="depoimentos" className="py-20 sm:py-28 bg-[#FFFDF8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <SectionLabel>Comentários de Quem Provou</SectionLabel>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#2C1B15] font-normal mt-3 mb-4">
            Quem Prova, Volta.
          </h2>
          <p className="text-[#4A2C20]/80 text-sm sm:text-base font-light leading-relaxed">
            A maior recompensa do nosso trabalho é saber que levamos um momento doce
            para a casa de pessoas tão queridas.
          </p>
        </div>

        {/* Depoimentos estilo caderninho de afeto */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="p-7 sm:p-8 rounded-3xl bg-[#F7F1E5]/50 border border-[#B9824A]/25 flex flex-col justify-between relative shadow-xs transition-all duration-300 hover:border-[#B9824A]/50 hover:bg-[#F7F1E5]/80"
            >
              <Quote className="w-8 h-8 text-[#B9824A]/30 mb-4" />
              
              <p className="font-serif italic text-lg sm:text-xl text-[#2C1B15] leading-relaxed mb-6">
                “{item.quote}”
              </p>

              <div className="pt-4 border-t border-[#B9824A]/15 flex items-center justify-between">
                <div>
                  <span className="text-sm font-semibold text-[#2C1B15] block">
                    — {item.author}
                  </span>
                  <span className="text-xs text-[#77806A]">
                    {item.occasion}
                  </span>
                </div>
                {item.favoriteItem && (
                  <span className="text-[11px] font-medium text-[#B9824A] bg-[#FFFDF8] px-2.5 py-1 rounded-full border border-[#B9824A]/20">
                    {item.favoriteItem}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
