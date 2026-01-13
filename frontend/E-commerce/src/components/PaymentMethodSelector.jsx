import React from "react";

const PaymentMethodSelector = ({ selectedMethod, onSelect }) => {
  const methods = [
    { id: "UPI", label: "UPI / VPA", icon: "📱", desc: "Google Pay, PhonePe" },
    {
      id: "CREDIT_CARD",
      label: "Credit Card",
      icon: "💳",
      desc: "Visa, Mastercard",
    },
    {
      id: "DEBIT_CARD",
      label: "Debit Card",
      icon: "💳",
      desc: "All local banks",
    },
    {
      id: "NET_BANKING",
      label: "Net Banking",
      icon: "🏦",
      desc: "Secure HDFC/SBI",
    },
  ];

  return (
    <div className="w-full">
      <h3 className="text-xl font-semibold text-white/90 mb-6 tracking-wide ml-1">
        Select Payment Method
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {methods.map((method) => (
          <div
            key={method.id}
            onClick={() => onSelect(method.id)}
            className={`
              relative overflow-hidden group cursor-pointer
              rounded-2xl p-5 border transition-all duration-300
              ${
                selectedMethod === method.id
                  ? "bg-glass-200 border-liquid-cyan/40 shadow-glow ring-1 ring-liquid-cyan/20"
                  : "bg-glass-100 border-white/5 hover:bg-glass-200 hover:border-white/10 hover:-translate-y-1"
              }
            `}
          >
            {/* Active Gradient Background */}
            {selectedMethod === method.id && (
              <div className="absolute inset-0 bg-gradient-to-br from-liquid-main/10 to-transparent pointer-events-none" />
            )}

            <div className="relative z-10 flex items-start gap-4">
              <div
                className={`
                p-3 rounded-xl text-2xl transition-all duration-300
                ${
                  selectedMethod === method.id
                    ? "bg-liquid-main/20 text-liquid-cyan"
                    : "bg-white/5 text-gray-400 group-hover:text-white"
                }
              `}
              >
                {method.icon}
              </div>
              <div>
                <span
                  className={`block font-medium text-lg transition-colors ${
                    selectedMethod === method.id
                      ? "text-white"
                      : "text-gray-300 group-hover:text-white"
                  }`}
                >
                  {method.label}
                </span>
                <span className="text-sm text-gray-500 group-hover:text-gray-400 transition-colors">
                  {method.desc}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PaymentMethodSelector;
