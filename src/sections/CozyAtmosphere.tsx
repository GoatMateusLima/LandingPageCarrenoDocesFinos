import React from "react";
import { SectionLabel } from "../components/SectionLabel";
import { Coffee, Heart, Smile } from "lucide-react";

export const CozyAtmosphere: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-[#FFFDF8] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Texto Emocional */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <SectionLabel>Conforto & Afeto</SectionLabel>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#2C1B15] font-normal leading-tight">
              Da nossa cozinha para a sua mesa.
            </h2>

            <p className="font-serif italic text-xl sm:text-2xl text-[#B9824A]">
              “Porque algumas coisas têm gosto de casa.”
            </p>

            <p className="text-base sm:text-lg text-[#4A2C20]/80 font-light leading-relaxed">
              Você já reparou como um pedaço de bolo macio acompanhado de café passado
              consegue transformar o ritmo de um dia agitado?
            </p>

            <p className="text-sm sm:text-base text-[#4A2C20]/80 font-light leading-relaxed">
              Não vendemos doces em série. Criamos pequenos respiros na rotina: momentos
              em que você senta com quem gosta, divide uma fatia e se reconecta com aquilo
              que é simples, verdadeiro e gostoso.
            </p>

            {/* Três pilares caseiros */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-[#F7F1E5]/70 border border-[#B9824A]/20">
                <Coffee className="w-5 h-5 text-[#B9824A] mb-2" />
                <h4 className="font-serif text-sm font-semibold text-[#2C1B15]">
                  Café & Companhia
                </h4>
                <p className="text-xs text-[#4A2C20]/75 mt-1 font-light">
                  A combinação ideal para tardes em família.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F7F1E5]/70 border border-[#B9824A]/20">
                <Heart className="w-5 h-5 text-[#B9684D] mb-2" />
                <h4 className="font-serif text-sm font-semibold text-[#2C1B15]">
                  Receita Afetiva
                </h4>
                <p className="text-xs text-[#4A2C20]/75 mt-1 font-light">
                  Feito para pessoas, não para estoques.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F7F1E5]/70 border border-[#B9824A]/20">
                <Smile className="w-5 h-5 text-[#77806A] mb-2" />
                <h4 className="font-serif text-sm font-semibold text-[#2C1B15]">
                  Pura Lembrança
                </h4>
                <p className="text-xs text-[#4A2C20]/75 mt-1 font-light">
                  Aquele gostinho que remete à infância.
                </p>
              </div>
            </div>

          </div>

          {/* Composição Fotográfica Acolhedora */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6">
            <div className="space-y-4 sm:space-y-6">
              <div className="rounded-3xl overflow-hidden shadow-lg border border-[#B9824A]/20 aspect-[3/4] bg-[#F7F1E5]">
                <img
                  src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=80"
                  alt="Pão artesanal fresco saído do forno"
                  className="w-full h-full object-cover img-editorial"
                />
              </div>
              <div className="rounded-3xl overflow-hidden shadow-lg border border-[#B9824A]/20 aspect-square bg-[#F7F1E5]">
                <img
                  src="https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80"
                  alt="Bolo artesanal fatiado"
                  className="w-full h-full object-cover img-editorial"
                />
              </div>
            </div>

            <div className="space-y-4 sm:space-y-6 pt-6 sm:pt-10">
              <div className="rounded-3xl overflow-hidden shadow-lg border border-[#B9824A]/20 aspect-square bg-[#F7F1E5]">
                <img
                  src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80"
                  alt="Café quente preparado na mesa"
                  className="w-full h-full object-cover img-editorial"
                />
              </div>
              <div className="rounded-3xl overflow-hidden shadow-lg border border-[#B9824A]/20 aspect-[3/4] bg-[#F7F1E5]">
                <img
                  src="https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=700&q=80"
                  alt="Bolo de pote artesanal com frutas frescas"
                  className="w-full h-full object-cover img-editorial"
                />
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
