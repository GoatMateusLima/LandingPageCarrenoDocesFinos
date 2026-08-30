import React from "react";
import { ArrowDown, Heart } from "lucide-react";
import { brandConfig } from "../config/brand";
import { SectionLabel } from "../components/SectionLabel";
import { Button } from "../components/Button";

export const Hero: React.FC = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 overflow-hidden bg-[#FFFDF8]"
    >
      {/* Elementos sutis de fundo */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F7F1E5] rounded-full blur-3xl opacity-60 pointer-events-none -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#B9824A]/10 rounded-full blur-2xl pointer-events-none -ml-20 -mb-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Coluna de Texto & Manifesto */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <SectionLabel>{brandConfig.artisanBadge}</SectionLabel>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#2C1B15] font-normal tracking-tight leading-[1.12]">
              {brandConfig.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-[#4A2C20]/80 font-light max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {brandConfig.heroSubheadline}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button
                variant="primary"
                size="lg"
                href={brandConfig.whatsappUrl}
                withWhatsappIcon
              >
                Fazer meu pedido
              </Button>

              <Button
                variant="secondary"
                size="lg"
                href="#historia"
              >
                Conhecer nossa história
              </Button>
            </div>

            {/* Micro selo afetivo */}
            <div className="pt-6 flex items-center justify-center lg:justify-start gap-4 text-xs text-[#77806A]">
              <div className="flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-[#B9684D] fill-[#B9684D]" />
                <span>Receitas caseiras feitas do zero</span>
              </div>
              <span className="text-[#B9824A]/40">•</span>
              <div>Ingredientes selecionados</div>
            </div>
          </div>

          {/* Coluna Fotográfica Principal */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Moldura rústica suave */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#4A2C20]/15 border-4 border-[#FFFDF8] aspect-[4/5] bg-[#F7F1E5]">
                <img
                  src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85"
                  alt="Bolo artesanal de chocolate com calda aveludada da Carreno Doces Finos"
                  className="w-full h-full object-cover img-editorial"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C1B15]/40 via-transparent to-transparent"></div>
                
                {/* Nota de rodapé na foto */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#FFFDF8]/95 backdrop-blur-xs p-3.5 rounded-2xl border border-[#B9824A]/20 shadow-xs">
                  <p className="text-xs font-serif text-[#2C1B15] italic">
                    "Cheiro de bolo quentinho, café passado e aconchego de casa."
                  </p>
                </div>
              </div>

              {/* Card flutuante secundário: Trufa artesanal */}
              <div className="hidden sm:flex absolute -bottom-6 -left-6 bg-[#FFFDF8] p-3 rounded-2xl shadow-xl border border-[#B9824A]/20 items-center gap-3 max-w-[230px]">
                <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#F7F1E5] flex-shrink-0">
                  <img
                    src="https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=200&q=80"
                    alt="Trufas artesanais"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span className="text-[10px] text-[#B9824A] font-semibold uppercase tracking-wider block">
                    Feito à mão
                  </span>
                  <span className="text-xs font-medium text-[#2C1B15] line-clamp-1">
                    Trufas Tradicionais
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Scroll indicator discreto */}
        <div className="mt-16 text-center">
          <a
            href="#produtos"
            aria-label="Rolar para produtos"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#4A2C20]/60 hover:text-[#4A2C20] transition-colors"
          >
            <span>Descubra nossos doces</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#B9824A]" />
          </a>
        </div>
      </div>
    </section>
  );
};
