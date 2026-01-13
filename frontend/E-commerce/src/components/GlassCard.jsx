import React from "react";

const GlassCard = ({ children, className = "", hoverEffect = false }) => {
  return (
    <div
      className={`
        glass-panel 
        rounded-2xl 
        p-6 
        bg-gradient-to-br from-glass-200 to-glass-100
        transition-all duration-300 ease-out
        ${
          hoverEffect
            ? "hover:shadow-glow hover:border-glass-300 hover:-translate-y-1"
            : ""
        }
        ${className}
      `.trim()}
    >
      {/* Glossy overlay */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default GlassCard;
