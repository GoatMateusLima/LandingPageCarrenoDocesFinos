import React from "react";
import { brandConfig } from "../config/brand";
import { MessageCircle, MapPin, Clock, Heart } from "lucide-react";
import { InstagramIcon } from "../components/InstagramIcon";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2C1B15] text-[#F7F1E5] pt-16 pb-12 border-t border-[#4A2C20]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#4A2C20]/80">
          
          {/* Marca & Filosofia */}
          <div className="md:col-span-5 space-y-4">
            <span className="font-serif text-2xl sm:text-3xl text-[#FFFDF8] font-semibold block">
              {brandConfig.brandName}
            </span>
            <p className="text-xs tracking-widest uppercase text-[#B9824A] font-medium">
              {brandConfig.subtagline}
            </p>
            <p className="text-sm text-[#F7F1E5]/70 font-light leading-relaxed max-w-sm">
              Um sonho a dois construído com farinha, chocolate, paciência e o carinho
              de quem faz comida para acolher pessoas queridas.
            </p>
          </div>

          {/* Atendimento & Horários */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-serif text-base text-[#FFFDF8] font-medium tracking-wide">
              Horário & Produção
            </h4>
            
            <div className="space-y-2 text-xs text-[#F7F1E5]/80 font-light">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#B9824A] shrink-0 mt-0.5" />
                <span>{brandConfig.openingHours}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B9824A] shrink-0 mt-0.5" />
                <span>{brandConfig.city} • {brandConfig.addressNote}</span>
              </div>
            </div>
          </div>

          {/* Canais de Contato */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-serif text-base text-[#FFFDF8] font-medium tracking-wide">
              Fale Conosco
            </h4>
            
            <div className="space-y-2.5">
              <a
                href={brandConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-[#F7F1E5]/85 hover:text-[#B9824A] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#B9824A]" />
                <span>WhatsApp: {brandConfig.whatsappDisplay}</span>
              </a>

              <div>
                <a
                  href={brandConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-[#F7F1E5]/85 hover:text-[#B9824A] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-[#B9824A]" />
                  <span>Instagram: {brandConfig.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Linha Inferior de Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F1E5]/50">
          <p>
            © 2026 {brandConfig.brandName}. Todos os direitos reservados.
          </p>
          <p className="flex items-center gap-1.5">
            Feito com <Heart className="w-3.5 h-3.5 text-[#B9684D] fill-[#B9684D]" /> para momentos especiais.
          </p>
        </div>

      </div>
    </footer>
  );
};
