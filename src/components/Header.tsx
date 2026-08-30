import React, { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { brandConfig } from "../config/brand";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Início", href: "#inicio" },
    { label: "Doces", href: "#produtos" },
    { label: "Nossa História", href: "#historia" },
    { label: "Processo Artesanal", href: "#processo" },
    { label: "Depoimentos", href: "#depoimentos" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[#FFFDF8]/95 backdrop-blur-md shadow-xs border-b border-[#B9824A]/15 py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logotipo / Nome da Marca */}
        <a href="#inicio" className="group flex flex-col items-start">
          <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#2C1B15] group-hover:text-[#B9824A] transition-colors">
            {brandConfig.brandName}
          </span>
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#B9824A] font-medium hidden sm:inline-block">
            Doces Feitos com Afeto
          </span>
        </a>

        {/* Navegação Desktop */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navegação Principal">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs tracking-widest uppercase font-medium text-[#4A2C20]/80 hover:text-[#2C1B15] transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#B9824A] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Desktop */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={brandConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#4A2C20] text-[#FFFDF8] hover:bg-[#2C1B15] px-5 py-2.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all duration-300 shadow-sm active:scale-95"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#B9824A]" />
            <span>Fazer Pedido</span>
          </a>
        </div>

        {/* Botão Hamburger Mobile */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          className="md:hidden p-2 text-[#4A2C20] hover:text-[#2C1B15] focus:outline-hidden"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menu Mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FFFDF8] border-b border-[#B9824A]/20 px-6 py-6 space-y-4 shadow-xl animate-in fade-in slide-in-from-top-2 duration-300">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium tracking-wide uppercase text-[#4A2C20] py-2 border-b border-[#B9824A]/10"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2">
            <a
              href={brandConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#4A2C20] text-[#FFFDF8] px-5 py-3 rounded-full text-sm font-medium tracking-wider uppercase shadow-md active:scale-95"
            >
              <MessageCircle className="w-4 h-4 text-[#B9824A]" />
              <span>Fazer Pedido via WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
