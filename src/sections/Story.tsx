import React from "react";
import { brandConfig } from "../config/brand";
import { SectionLabel } from "../components/SectionLabel";
import { Button } from "../components/Button";
import { Heart, Sparkles, Coffee } from "lucide-react";

export const Story: React.FC = () => {
  return (
    <section id="historia" className="py-20 sm:py-28 bg-[#FFFDF8] relative overflow-hidden">
      
      {/* Detalhes de textura e aquecimento visual */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#F7F1E5] rounded-full blur-3xl opacity-70 pointer-events-none -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Fotografia Real do Casal */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative mx-auto max-w-md">
              
              {/* Borda decorativa estilo retrato de família */}
              <div className="relative p-3 bg-[#F7F1E5] rounded-3xl border-2 border-[#B9824A]/30 shadow-xl shadow-[#4A2C20]/10">
                <div className="overflow-hidden rounded-2xl aspect-[4/4.5] bg-[#EFE8D8] relative">
                  <img
                    src={brandConfig.coupleBrandingImage}
                    alt="Fundadores da Carreno Doces Finos na cozinha artesanal"
                    className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-102"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2C1B15]/50 via-transparent to-transparent"></div>
                  
                  {/* Legenda de afeto sobre a foto */}
                  <div className="absolute bottom-4 left-4 right-4 text-center">
                    <p className="text-xs text-[#FFFDF8] font-serif tracking-wide italic drop-shadow-sm">
                      Dois corações, uma cozinha e o sonho de adoçar vidas.
                    </p>
                  </div>
                </div>
              </div>

              {/* Tag manuscrita/etiqueta artesanal */}
              <div className="absolute -top-4 -right-2 sm:-right-4 bg-[#4A2C20] text-[#FFFDF8] px-4 py-2 rounded-2xl shadow-lg border border-[#B9824A]/40 flex items-center gap-2">
                <Heart className="w-3.5 h-3.5 text-[#B9824A] fill-[#B9824A]" />
                <span className="text-xs font-serif font-medium tracking-wide">
                  História Real
                </span>
              </div>

            </div>
          </div>

          {/* Narrativa Afetiva */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6 text-left">
            <SectionLabel>Nossa História</SectionLabel>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#2C1B15] font-normal leading-tight">
              Por trás de cada doce, existem duas histórias.
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#4A2C20]/85 font-light leading-relaxed">
              <p>
                Ela sempre teve uma facilidade rara: transformar ingredientes simples
                em memórias que reuniam toda a família ao redor da mesa. O cheiro de bolo
                assando na cozinha de casa sempre foi o sinal de que algo bom estava por vir.
              </p>

              <p>
                Ele descobriu nas trufas artesanais o prazer de criar com as próprias mãos
                e a vontade sincera de construir esse sonho a dois. Cada recheio, ponto de fogo
                e detalhe virou um projeto compartilhado com muita dedicação.
              </p>

              <p className="font-serif italic text-xl sm:text-2xl text-[#2C1B15] border-l-2 border-[#B9824A] pl-4 my-6">
                “Não somos uma grande fábrica. Somos duas pessoas apaixonadas por fazer
                comida de verdade, que decidiram transformar o afeto em um negócio familiar.”
              </p>

              <p>
                Hoje, cada bolo de pote, trufa moldada e fornada que sai da nossa cozinha
                carrega essa mesma intenção: levar o calor e a doçura de um lar para a sua mesa.
              </p>
            </div>

            {/* Destaques de Confiança */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#F7F1E5]/60 border border-[#B9824A]/20">
                <Sparkles className="w-5 h-5 text-[#B9824A] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-base font-semibold text-[#2C1B15]">
                    Feito do Zero
                  </h4>
                  <p className="text-xs text-[#4A2C20]/80 mt-0.5">
                    Sem misturas prontas industriais. Só ingredientes frescos e naturais.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#F7F1E5]/60 border border-[#B9824A]/20">
                <Coffee className="w-5 h-5 text-[#B9824A] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-base font-semibold text-[#2C1B15]">
                    Cuidado em Cada Caixa
                  </h4>
                  <p className="text-xs text-[#4A2C20]/80 mt-0.5">
                    Embalado como um presente feito para quem você mais ama.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Button
                variant="primary"
                size="md"
                href={brandConfig.whatsappUrl}
                withWhatsappIcon
              >
                Conversar com os fundadores
              </Button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
