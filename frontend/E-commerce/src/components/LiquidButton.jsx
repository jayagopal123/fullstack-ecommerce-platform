import React from "react";

const LiquidButton = ({
  children,
  onClick,
  disabled = false,
  fullWidth = false,
  variant = "primary",
  type = "button",
}) => {
  const baseStyles =
    "relative overflow-hidden rounded-xl font-medium tracking-wide transition-all duration-300 ease-out active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed group";

  const variants = {
    primary:
      "bg-gradient-to-r from-liquid-main via-liquid-cyan to-liquid-purple bg-[length:200%_auto] hover:bg-[position:100%_center] text-white shadow-lg shadow-blue-500/30",
    secondary:
      "bg-glass-200 hover:bg-glass-300 border border-glass-border text-primary backdrop-blur-md",
    glass:
      "bg-transparent border border-glass-300 hover:bg-glass-100 text-secondary hover:text-primary",
  };

  const widthClass = fullWidth ? "w-full py-4" : "px-8 py-3";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${widthClass}`}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>

      {/* Inner Glow Hack */}
      {variant === "primary" && (
        <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/20" />
      )}
    </button>
  );
};

export default LiquidButton;
