import React from "react";

interface SectionLabelProps {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}

export const SectionLabel: React.FC<SectionLabelProps> = ({
  children,
  light = false,
  className = "",
}) => {
  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest ${
        light
          ? "bg-[#FFFDF8]/10 text-[#F7F1E5] border border-[#FFFDF8]/20"
          : "bg-[#F7F1E5] text-[#B9824A] border border-[#B9824A]/25"
      } ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#B9824A]"></span>
      <span>{children}</span>
    </div>
  );
};
