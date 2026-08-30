import React from "react";
import { brandConfig } from "../config/brand";
import { SectionLabel } from "../components/SectionLabel";
import { Button } from "../components/Button";
import { Heart } from "lucide-react";
import { InstagramIcon } from "../components/InstagramIcon";

export const CTA: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-[#4A2C20] text-[#FFFDF8] relative overflow-hidden">
      {/* Luz ambiente suave */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#B9824A]/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        
        <SectionLabel light>Feito para Você</SectionLabel>

        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#FFFDF8] font-normal leading-tight">
          Tem um doce esperando por você.
        </h2>

        <p className="text-base sm:text-lg text-[#F7F1E5]/85 font-light max-w-xl mx-auto leading-relaxed">
          Faça seu pedido e leve um pouco desse sonho para sua casa.
          Será uma alegria imensa preparar sua encomenda com todo o nosso cuidado.
        </p>

        {/* Botões de Ação */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Button
            variant="secondary"
            size="lg"
            href={brandConfig.whatsappUrl}
            withWhatsappIcon
          >
            Fazer pedido no WhatsApp
          </Button>

          <a
            href={brandConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-4 rounded-full text-sm font-medium tracking-wide text-[#F7F1E5] border border-[#FFFDF8]/25 hover:border-[#FFFDF8] hover:bg-[#FFFDF8]/10 transition-all duration-300 active:scale-95"
          >
            <InstagramIcon className="w-4 h-4 text-[#B9824A]" />
            <span>Ver nosso Instagram</span>
          </a>
        </div>

        <div className="pt-6 flex items-center justify-center gap-2 text-xs text-[#F7F1E5]/60 font-light">
          <Heart className="w-3.5 h-3.5 text-[#B9684D] fill-[#B9684D]" />
          <span>Atendimento carinhoso e direto com o casal</span>
        </div>

      </div>
    </section>
  );
};
