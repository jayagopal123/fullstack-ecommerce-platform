import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import PaymentMethodSelector from "../components/PaymentMethodSelector";
import { CreditCardForm, UPIForm } from "../components/PaymentForms";
import OTPModal from "../components/OTPModal";
import GlassCard from "../components/GlassCard";
import LiquidButton from "../components/LiquidButton";
import { initiatePayment, validateOTP } from "../services/paymentService";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedMethod, setSelectedMethod] = useState("CREDIT_CARD");
  const [showOTP, setShowOTP] = useState(false);
  const [currentTransactionId, setCurrentTransactionId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Get order data from navigation state, fallback to dummy amount
  const { orderId, amount: orderAmount, items } = location.state || {};

  // Determine the total amount to charge:
  // 1) Use explicit numeric `orderAmount` if provided
  // 2) Otherwise, compute from `items` (supports shapes like {product:{price}, quantity} or {price, quantity})
  // 3) Fallback to a default amount
  const amount =
    typeof orderAmount === "number"
      ? orderAmount
      : Array.isArray(items)
      ? items.reduce((sum, item) => {
          const unitPrice = item.product?.price ?? item.price ?? item.cost ?? 0;
          const qty = item.quantity ?? 1;
          return sum + unitPrice * qty;
        }, 0)
      : 4999;

  const handlePaymentSubmit = async (paymentDetails) => {
    setIsLoading(true);
    try {
      const data = await initiatePayment(
        amount,
        selectedMethod,
        paymentDetails
      );
      if (data.success) {
        setCurrentTransactionId(data.transactionId);
        setShowOTP(true);
      } else {
        alert("Failed to initiate payment");
      }
    } catch (error) {
      console.error(error);
      alert("Error initiating payment");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOTPVerify = async (otp) => {
    setIsLoading(true);
    try {
      const data = await validateOTP(currentTransactionId, otp);
      setShowOTP(false);
      navigate(`/payment-result?transactionId=${currentTransactionId}`);
    } catch (error) {
      console.error(error);
      alert("Error verifying OTP");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Payment Methods */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
              Checkout
            </h1>
            <p className="text-gray-400">Complete your purchase securely.</p>
          </div>

          <PaymentMethodSelector
            selectedMethod={selectedMethod}
            onSelect={setSelectedMethod}
          />
        </div>

        {/* Right Column: Active Form & Order Summary */}
        <div className="lg:col-span-5 relative">
          <GlassCard className="sticky top-24 min-h-[500px] flex flex-col">
            <div className="flex justify-between items-center mb-8 pb-6 border-b border-glass-border">
              <div>
                <span className="text-gray-400 text-sm uppercase tracking-wider block">
                  Total Amount
                </span>
                <span className="text-3xl font-bold text-white">
                  ₹{amount.toLocaleString()}
                </span>
              </div>
              <div className="bg-glass-200 px-3 py-1 rounded-full border border-glass-border">
                <span className="text-xs text-liquid-cyan font-medium">
                  Secured by GlassOS
                </span>
              </div>
            </div>

            <div className="flex-grow">
              <h3 className="text-lg font-semibold text-white mb-4">
                {selectedMethod === "CREDIT_CARD" && "Enter Card Details"}
                {selectedMethod === "DEBIT_CARD" && "Enter Card Details"}
                {selectedMethod === "UPI" && "Enter UPI ID"}
                {selectedMethod === "NET_BANKING" && "Select Bank"}
              </h3>

              {selectedMethod === "CREDIT_CARD" ||
              selectedMethod === "DEBIT_CARD" ? (
                <CreditCardForm onSubmit={handlePaymentSubmit} />
              ) : selectedMethod === "UPI" ? (
                <UPIForm onSubmit={handlePaymentSubmit} />
              ) : (
                <div className="text-center py-12">
                  <div className="text-4xl mb-4">🏦</div>
                  <p className="text-gray-400 mb-6">
                    Redirecting to simulated Net Banking portal...
                  </p>
                  <LiquidButton
                    onClick={() => handlePaymentSubmit({ bank: "HDFC" })}
                    fullWidth
                    variant="primary"
                  >
                    Proceed Securely
                  </LiquidButton>
                </div>
              )}
            </div>

            <div className="mt-8 pt-6 border-t border-glass-border text-center">
              <div className="flex justify-center gap-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-300">
                <span className="text-2xl">🔒</span>
                <span className="text-2xl">🛡️</span>
                <span className="text-2xl">💳</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      <OTPModal
        isOpen={showOTP}
        onClose={() => setShowOTP(false)}
        onVerify={handleOTPVerify}
        isLoading={isLoading}
      />
    </div>
  );
};

export default CheckoutPage;
