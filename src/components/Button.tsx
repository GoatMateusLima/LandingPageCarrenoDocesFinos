import React from "react";
import { MessageCircle } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "whatsapp" | "outline";
  size?: "sm" | "md" | "lg";
  href?: string;
  isExternal?: boolean;
  withWhatsappIcon?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  href,
  isExternal,
  withWhatsappIcon = false,
  children,
  className = "",
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-medium tracking-wide transition-all duration-300 rounded-full cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-[#B9824A] focus:ring-offset-2";

  const sizeStyles = {
    sm: "text-xs px-4 py-2 gap-1.5",
    md: "text-sm px-6 py-3 gap-2",
    lg: "text-base px-8 py-4 gap-2.5 shadow-sm",
  };

  const variantStyles = {
    primary:
      "bg-[#4A2C20] text-[#FFFDF8] hover:bg-[#2C1B15] active:scale-[0.98] shadow-md shadow-[#4A2C20]/15",
    secondary:
      "bg-[#F7F1E5] text-[#4A2C20] border border-[#B9824A]/30 hover:bg-[#EFE8D8] hover:border-[#B9824A] active:scale-[0.98]",
    whatsapp:
      "bg-[#4A2C20] text-[#FFFDF8] hover:bg-[#341F16] border border-[#B9824A]/40 active:scale-[0.98] shadow-md",
    outline:
      "bg-transparent text-[#4A2C20] border border-[#4A2C20]/30 hover:border-[#4A2C20] hover:bg-[#F7F1E5]/50 active:scale-[0.98]",
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={isExternal || href.startsWith("http") ? "_blank" : undefined}
        rel={isExternal || href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={combinedClasses}
      >
        {withWhatsappIcon && <MessageCircle className="w-4 h-4 text-[#B9824A]" />}
        <span>{children}</span>
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {withWhatsappIcon && <MessageCircle className="w-4 h-4 text-[#B9824A]" />}
      <span>{children}</span>
    </button>
  );
};
