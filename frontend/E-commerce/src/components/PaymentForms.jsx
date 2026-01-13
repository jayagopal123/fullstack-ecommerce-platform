import React, { useState } from "react";
import GlowInput from "./GlowInput";
import LiquidButton from "./LiquidButton";

export const CreditCardForm = ({ onSubmit }) => {
  const [details, setDetails] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    name: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDetails({ ...details, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(details);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 mt-4">
      <GlowInput
        type="text"
        name="cardNumber"
        placeholder="Card Number (XXXX XXXX XXXX XXXX)"
        value={details.cardNumber}
        onChange={handleChange}
        required
        maxLength={19}
        icon={<span className="text-lg">💳</span>}
      />

      <div className="flex gap-4">
        <div className="flex-1">
          <GlowInput
            type="text"
            name="expiry"
            placeholder="MM / YY"
            value={details.expiry}
            onChange={handleChange}
            required
            maxLength={5}
          />
        </div>
        <div className="flex-1">
          <GlowInput
            type="password"
            name="cvv"
            placeholder="CVV"
            value={details.cvv}
            onChange={handleChange}
            required
            maxLength={3}
          />
        </div>
      </div>

      <GlowInput
        type="text"
        name="name"
        placeholder="Card Holder Name"
        value={details.name}
        onChange={handleChange}
        required
        icon={<span className="text-lg">👤</span>}
      />

      <div className="mt-4">
        <LiquidButton type="submit" fullWidth variant="primary">
          Pay Now
        </LiquidButton>
      </div>

      <p className="text-xs text-center text-gray-500 mt-2">
        🔒 Encrypted & Secure. Use dummy data for testing.
      </p>
    </form>
  );
};

export const UPIForm = ({ onSubmit }) => {
  const [vpa, setVpa] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ vpa });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 mt-4">
      <div className="text-sm text-gray-400 mb-2">
        Enter your Virtual Payment Address (VPA) to proceed.
      </div>

      <GlowInput
        type="text"
        placeholder="username@upi"
        value={vpa}
        onChange={(e) => setVpa(e.target.value)}
        required
        icon={<span className="text-lg">📱</span>}
      />

      <LiquidButton type="submit" fullWidth variant="primary">
        Verify & Pay
      </LiquidButton>
    </form>
  );
};
