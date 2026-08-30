import React from "react";
import { getCustomWhatsappUrl } from "../config/brand";
import { SectionLabel } from "../components/SectionLabel";
import { Button } from "../components/Button";
import { Sparkles, Clock } from "lucide-react";

export const FeaturedProduct: React.FC = () => {
  const whatsappUrl = getCustomWhatsappUrl("Trufas Artesanais da Casa");

  return (
    <section className="py-20 sm:py-28 bg-[#4A2C20] text-[#FFFDF8] relative overflow-hidden">
      
      {/* Luz ambiente sutil */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#B9824A]/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Imagem em Destaque Absoluto */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#FFFDF8]/15 bg-[#2C1B15] aspect-[4/3] sm:aspect-[16/11]">
              <img
                src="https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=1200&q=85"
                alt="A Trufa Artesanal da Casa - Carreno Doces Finos"
                className="w-full h-full object-cover img-editorial"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1B15]/70 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <span className="bg-[#B9824A] text-[#FFFDF8] text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                  Destaque da Confeitaria
                </span>
                <span className="text-xs text-[#FFFDF8]/90 italic font-serif">
                  Feitas uma a uma
                </span>
              </div>
            </div>
          </div>

          {/* Texto de Apelo Emocional & Gastronômico */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <SectionLabel light>O Segredo da Casa</SectionLabel>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#FFFDF8] font-normal leading-tight">
              A Trufa Artesanal da Casa
            </h2>

            <p className="font-serif italic text-2xl sm:text-3xl text-[#B9824A] leading-snug">
              “Tem coisa melhor do que aquele doce que você prova uma vez e já quer levar outro para casa?”
            </p>

            <p className="text-base text-[#F7F1E5]/80 font-light leading-relaxed">
              O coração desta receita é o equilíbrio perfeito: uma camada fina e crocante
              de chocolate nobre que se rompe ao toque para liberar uma ganache sedosa,
              feita com paciência no fogo brando e finalizada à mão. É a receita preferida
              dele e o doce que mais faz novos clientes se apaixonarem.
            </p>

            {/* Ficha rápida artesanal */}
            <div className="grid grid-cols-2 gap-4 py-3 border-y border-[#FFFDF8]/15">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[#B9824A]" />
                <span className="text-xs text-[#F7F1E5]">Cacau selecionado</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#B9824A]" />
                <span className="text-xs text-[#F7F1E5]">Preparo diário fresco</span>
              </div>
            </div>

            <div className="pt-2">
              <Button
                variant="secondary"
                size="lg"
                href={whatsappUrl}
                withWhatsappIcon
              >
                Quero pedir agora
              </Button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
