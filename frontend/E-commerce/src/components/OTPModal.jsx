import React, { useState, useEffect } from "react";
import FrostedModal from "./FrostedModal";
import GlowInput from "./GlowInput";
import LiquidButton from "./LiquidButton";

const OTPModal = ({ isOpen, onClose, onVerify, isLoading }) => {
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    let interval;
    if (isOpen && timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isOpen, timer]);

  return (
    <FrostedModal
      isOpen={isOpen}
      onClose={onClose}
      title="Security Verification"
    >
      <div className="text-center">
        <div className="mb-6">
          <p className="text-gray-300 text-sm mb-2">
            A One-Time Password has been sent to your registered mobile.
          </p>
          <div className="bg-liquid-main/10 border border-liquid-main/20 rounded-lg p-3 inline-block">
            <p className="text-liquid-cyan font-mono text-sm">
              TEST OTP: 123456
            </p>
          </div>
        </div>

        <div className="mb-8">
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            maxLength={6}
            placeholder="• • • • • •"
            className="w-full text-center text-3xl tracking-[1em] py-4 bg-transparent border-b-2 border-glass-300 focus:border-liquid-cyan outline-none text-white transition-all font-mono placeholder-white/10"
          />
        </div>

        {isLoading ? (
          <div className="animate-pulse flex justify-center items-center gap-2 text-liquid-cyan font-medium py-3">
            <span
              className="w-2 h-2 rounded-full bg-liquid-cyan animate-bounce"
              style={{ animationDelay: "0ms" }}
            />
            <span
              className="w-2 h-2 rounded-full bg-liquid-cyan animate-bounce"
              style={{ animationDelay: "150ms" }}
            />
            <span
              className="w-2 h-2 rounded-full bg-liquid-cyan animate-bounce"
              style={{ animationDelay: "300ms" }}
            />
            Verifying
          </div>
        ) : (
          <LiquidButton
            onClick={() => onVerify(otp)}
            fullWidth
            variant="primary"
            disabled={otp.length !== 6}
          >
            Confirm Payment
          </LiquidButton>
        )}

        <div className="mt-6 flex justify-between items-center text-sm">
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-white transition-colors"
          >
            Cancel
          </button>
          <div className="text-gray-400">
            {timer > 0 ? (
              <span>
                Resend in{" "}
                <span className="text-liquid-cyan font-mono w-6 inline-block text-right">
                  {timer}s
                </span>
              </span>
            ) : (
              <button
                onClick={() => setTimer(30)}
                className="text-liquid-main hover:text-liquid-cyan transition-colors font-medium"
              >
                Resend Code
              </button>
            )}
          </div>
        </div>
      </div>
    </FrostedModal>
  );
};

export default OTPModal;
