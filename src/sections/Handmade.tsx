import React from "react";
import { SectionLabel } from "../components/SectionLabel";

export const Handmade: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "PREPARAR",
      subtitle: "Ingredientes Selecionados",
      description:
        "Cacau nobre, frutas frescas, manteiga de verdade e farinha pura. Selecionamos cada item com a mesma exigência que cozinhamos para os nossos filhos.",
      image:
        "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=700&q=80",
    },
    {
      number: "02",
      title: "CRIAR",
      subtitle: "Mão na Massa",
      description:
        "Cada receita é feita manualmente, no tempo certo do fogo e do descanso. Nada de esteiras automáticas: é trabalho de carinho e paciência.",
      image:
        "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=700&q=80",
    },
    {
      number: "03",
      title: "ENTREGAR",
      subtitle: "Carinho na Embalagem",
      description:
        "Tudo acondicionado com delicadeza artesanal para chegar fresco, perfumado e intacto, pronto para transformar sua mesa em um momento especial.",
      image:
        "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=700&q=80",
    },
  ];

  return (
    <section id="processo" className="py-20 sm:py-28 bg-[#F7F1E5]/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <SectionLabel>Nosso Processo</SectionLabel>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#2C1B15] font-normal mt-3 mb-4">
            Feito à Mão do Início ao Fim
          </h2>
          <p className="text-[#4A2C20]/80 text-sm sm:text-base font-light leading-relaxed">
            O sabor inesquecível nasce do respeito ao tempo de cada receita.
            Veja como transformamos matéria-prima em afeto.
          </p>
        </div>

        {/* Três Etapas Editoriais */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          {steps.map((step) => (
            <div
              key={step.number}
              className="group flex flex-col bg-[#FFFDF8] rounded-3xl overflow-hidden border border-[#B9824A]/25 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              {/* Fotografia da Etapa */}
              <div className="relative aspect-[16/11] overflow-hidden bg-[#F7F1E5]">
                <img
                  src={step.image}
                  alt={step.subtitle}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 w-11 h-11 rounded-full bg-[#4A2C20] text-[#FFFDF8] font-serif text-base font-bold flex items-center justify-center shadow-md">
                  {step.number}
                </div>
              </div>

              {/* Descrição */}
              <div className="p-6 sm:p-7 flex flex-col flex-grow">
                <span className="text-[11px] font-semibold text-[#B9824A] uppercase tracking-widest block mb-1">
                  {step.title}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-[#2C1B15] font-medium mb-3">
                  {step.subtitle}
                </h3>
                <p className="text-sm text-[#4A2C20]/80 leading-relaxed font-light flex-grow">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
