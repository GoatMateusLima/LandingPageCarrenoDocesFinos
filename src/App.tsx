import React from "react";
import { Header } from "./components/Header";
import { Hero } from "./sections/Hero";
import { Products } from "./sections/Products";
import { FeaturedProduct } from "./sections/FeaturedProduct";
import { Story } from "./sections/Story";
import { Handmade } from "./sections/Handmade";
import { CozyAtmosphere } from "./sections/CozyAtmosphere";
import { Gallery } from "./sections/Gallery";
import { Testimonials } from "./sections/Testimonials";
import { CTA } from "./sections/CTA";
import { Footer } from "./sections/Footer";
import { brandConfig } from "./config/brand";
import { MessageCircle } from "lucide-react";

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FFFDF8] text-[#2C1B15] flex flex-col font-sans selection:bg-[#B9824A]/25">
      {/* Cabeçalho Fixo Discreto */}
      <Header />

      {/* Conteúdo Sequencial & Emocional da Landing Page */}
      <main className="flex-grow">
        {/* 1. Hero: Impacto visual e gastronômico */}
        <Hero />

        {/* 2. Vitrine Editorial dos Doces */}
        <Products />

        {/* 3. Destaque Especial: A Trufa Artesanal da Casa */}
        <FeaturedProduct />

        {/* 4. A História Real do Casal & Fotografia Original */}
        <Story />

        {/* 5. Processo Feito à Mão: Preparar, Criar e Entregar */}
        <Handmade />

        {/* 6. Aconchego: Da Nossa Cozinha para a Sua Mesa */}
        <CozyAtmosphere />

        {/* 7. Galeria Editorial de Fotos */}
        <Gallery />

        {/* 8. Depoimentos Afetivos e Sinceros */}
        <Testimonials />

        {/* 9. Chamada Final Emocional para Pedidos */}
        <CTA />
      </main>

      {/* Rodapé da Marca */}
      <Footer />

      {/* Botão Flutuante de WhatsApp para Conversão Rápida */}
      <aside aria-label="Contato rápido via WhatsApp">
        <a
          href={brandConfig.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-40 bg-[#4A2C20] text-[#FFFDF8] p-3.5 sm:p-4 rounded-full shadow-2xl border-2 border-[#B9824A]/40 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2.5 group"
          title="Fazer pedido no WhatsApp"
        >
          <MessageCircle className="w-6 h-6 text-[#B9824A] group-hover:rotate-12 transition-transform duration-300" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 ease-in-out text-xs font-medium tracking-wide uppercase pr-1">
            Fazer Pedido
          </span>
        </a>
      </aside>
    </div>
  );
};

export default App;
