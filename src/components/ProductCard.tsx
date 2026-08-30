import React from "react";
import { MessageCircle } from "lucide-react";
import type { Product } from "../data/products";
import { getCustomWhatsappUrl } from "../config/brand";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const whatsappUrl = getCustomWhatsappUrl(product.name);

  return (
    <article className="group flex flex-col bg-[#FFFDF8] rounded-2xl overflow-hidden border border-[#B9824A]/20 transition-all duration-500 hover:border-[#B9824A]/50 hover:shadow-lg hover:shadow-[#4A2C20]/5">
      {/* Imagem Gastronômica */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F1E5]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {product.tag && (
          <span className="absolute top-3 left-3 bg-[#4A2C20]/90 backdrop-blur-xs text-[#FFFDF8] text-[11px] font-medium tracking-wider uppercase px-2.5 py-1 rounded-full border border-[#FFFDF8]/20">
            {product.tag}
          </span>
        )}
      </div>

      {/* Conteúdo Editorial */}
      <div className="flex flex-col flex-grow p-5 sm:p-6 justify-between">
        <div>
          <span className="text-[11px] font-medium text-[#B9824A] uppercase tracking-wider">
            {product.categoryLabel}
          </span>
          <h3 className="font-serif text-xl sm:text-2xl text-[#2C1B15] font-semibold mt-1 mb-2 group-hover:text-[#B9824A] transition-colors duration-300">
            {product.name}
          </h3>
          <p className="text-[#4A2C20]/80 text-sm leading-relaxed font-light">
            {product.description}
          </p>

          {product.details && (
            <div className="mt-3 pt-3 border-t border-[#B9824A]/15 text-xs text-[#77806A] font-medium">
              {product.details}
            </div>
          )}
        </div>

        {/* Ação direta para WhatsApp */}
        <div className="mt-5 pt-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-medium text-[#4A2C20] bg-[#F7F1E5] hover:bg-[#4A2C20] hover:text-[#FFFDF8] border border-[#B9824A]/30 transition-all duration-300 active:scale-[0.98]"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#B9824A]" />
            <span>Encomendar este doce</span>
          </a>
        </div>
      </div>
    </article>
  );
};
