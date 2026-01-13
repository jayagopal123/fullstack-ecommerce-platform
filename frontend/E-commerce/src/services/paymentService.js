const API_URL = "http://localhost:5000/api/payment"; // Adjust port if needed

export const initiatePayment = async (
  amount,
  paymentMethod,
  paymentDetails
) => {
  const response = await fetch(`${API_URL}/initiate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount, paymentMethod, paymentDetails }),
  });
  return response.json();
};

export const validateOTP = async (transactionId, otp) => {
  const response = await fetch(`${API_URL}/validate-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ transactionId, otp }),
  });
  return response.json();
};

export const getTransactionStatus = async (transactionId) => {
  const response = await fetch(`${API_URL}/status/${transactionId}`);
  return response.json();
};
