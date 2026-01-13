import React from "react";

const GlowInput = ({
  type = "text",
  placeholder,
  value,
  onChange,
  name,
  maxLength,
  required,
  icon,
}) => {
  return (
    <div className="relative group">
      {/* Icon */}
      {icon && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-glass-300 group-focus-within:text-liquid-cyan transition-colors duration-300">
          {icon}
        </div>
      )}

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        required={required}
        className={`
          w-full 
          bg-glass-100 
          backdrop-blur-md 
          border border-glass-border 
          rounded-xl 
          ${icon ? "pl-12" : "pl-4"} pr-4 py-4
          text-primary 
          placeholder-glass-300 
          outline-none 
          transition-all duration-300
          focus:border-liquid-cyan/50 
          focus:shadow-[0_0_20px_rgba(6,182,212,0.15)] 
          focus:bg-glass-200
        `}
      />
    </div>
  );
};

export default GlowInput;
