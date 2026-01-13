import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { getTransactionStatus } from "../services/paymentService";
import GlassCard from "../components/GlassCard";
import LiquidButton from "../components/LiquidButton";

const PaymentResult = () => {
  const [searchParams] = useSearchParams();
  const transactionId = searchParams.get("transactionId");
  const navigate = useNavigate();
  const [status, setStatus] = useState("LOADING");
  const [transaction, setTransaction] = useState(null);

  useEffect(() => {
    if (transactionId) {
      getTransactionStatus(transactionId)
        .then((data) => {
          if (data.success) {
            setStatus(data.status);
            setTransaction(data.transaction);
          } else {
            setStatus("ERROR");
          }
        })
        .catch(() => setStatus("ERROR"));
    }
  }, [transactionId]);

  const InfoRow = ({ label, value }) => (
    <div className="flex justify-between items-center py-3 border-b border-glass-border last:border-0 text-sm">
      <span className="text-gray-400">{label}</span>
      <span className="font-medium text-white">{value}</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center p-4">
      <div className="w-full max-w-lg relative">
        {status === "LOADING" && (
          <div className="text-center">
            <div className="animate-spin text-4xl mb-4">⏳</div>
            <p className="text-white animate-pulse">
              Retrieving transaction details...
            </p>
          </div>
        )}

        {(status === "SUCCESS" || status === "FAILED") && (
          <GlassCard className="text-center overflow-hidden !p-0">
            <div
              className={`h-2 bg-gradient-to-r ${
                status === "SUCCESS"
                  ? "from-green-500 to-emerald-400"
                  : "from-red-500 to-rose-600"
              }`}
            />
            <div className="p-8 pb-12">
              <div
                className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center text-4xl mb-6 shadow-glow ${
                  status === "SUCCESS"
                    ? "bg-green-500/20 text-green-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                {status === "SUCCESS" ? "✓" : "✕"}
              </div>

              <h1 className="text-3xl font-bold text-white mb-2">
                {status === "SUCCESS" ? "Payment Successful" : "Payment Failed"}
              </h1>
              <p className="text-gray-400 mb-8">
                {status === "SUCCESS"
                  ? "Your transaction has been processed securely."
                  : "Something went wrong. Please try again."}
              </p>

              <div className="bg-glass-100 rounded-xl p-6 mb-8 text-left">
                {transaction && (
                  <>
                    <InfoRow
                      label="Transaction ID"
                      value={transaction.transactionId}
                    />
                    <InfoRow
                      label="Amount Paid"
                      value={`₹${transaction.amount}`}
                    />
                    <InfoRow
                      label="Payment Method"
                      value={transaction.paymentMethod?.replace("_", " ")}
                    />
                    <InfoRow
                      label="Date"
                      value={new Date(
                        transaction.createdAt
                      ).toLocaleDateString()}
                    />
                  </>
                )}
              </div>

              <div className="space-y-3">
                <LiquidButton
                  onClick={() => navigate("/")}
                  fullWidth
                  variant="secondary"
                >
                  Return to Home
                </LiquidButton>

                {status === "FAILED" && (
                  <LiquidButton
                    onClick={() => navigate("/checkout")}
                    fullWidth
                    variant="primary"
                  >
                    Try Again
                  </LiquidButton>
                )}
              </div>
            </div>
          </GlassCard>
        )}

        {status === "ERROR" && (
          <GlassCard className="text-center p-12">
            <h1 className="text-red-400 text-xl font-bold mb-4">
              Transaction Not Found
            </h1>
            <LiquidButton onClick={() => navigate("/")} variant="secondary">
              Go Home
            </LiquidButton>
          </GlassCard>
        )}
      </div>
    </div>
  );
};

export default PaymentResult;
