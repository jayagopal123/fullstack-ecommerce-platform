const Transaction = require("../models/transaction.model");

exports.initiatePayment = async (req, res) => {
  try {
    const { amount, paymentMethod, paymentDetails } = req.body;

    // Simple ID generation without external deps
    const transactionId = `TXN_${Date.now()}_${Math.floor(
      Math.random() * 1000
    )}`;

    // Mask details for security simulation
    let maskedDetails = {};
    if (paymentMethod === "CREDIT_CARD" || paymentMethod === "DEBIT_CARD") {
      const last4 = paymentDetails.cardNumber.slice(-4);
      maskedDetails = {
        ...paymentDetails,
        cardNumber: `XXXX-XXXX-XXXX-${last4}`,
        cvv: "XXX",
      };
    } else if (paymentMethod === "UPI") {
      maskedDetails = { vpa: paymentDetails.vpa };
    } else {
      maskedDetails = paymentDetails;
    }

    const newTransaction = new Transaction({
      transactionId,
      amount,
      paymentMethod,
      paymentDetails: maskedDetails,
      status: "PENDING",
    });

    await newTransaction.save();

    res.status(201).json({
      success: true,
      message: "Payment initiated",
      transactionId,
    });
  } catch (error) {
    console.error("Error initiating payment:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

exports.validateOTP = async (req, res) => {
  try {
    const { transactionId, otp } = req.body;

    const transaction = await Transaction.findOne({ transactionId });
    if (!transaction) {
      return res
        .status(404)
        .json({ success: false, message: "Transaction not found" });
    }

    // SIMULATION LOGIC: Wait 2s
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Dummy validation
    const isSuccess = otp === "123456" && transaction.amount % 100 !== 99;

    if (isSuccess) {
      transaction.status = "SUCCESS";
    } else {
      transaction.status = "FAILED";
    }

    await transaction.save();

    res.json({
      success: isSuccess,
      message: isSuccess
        ? "Payment Successful"
        : "Payment Failed (Invalid OTP)",
      status: transaction.status,
    });
  } catch (error) {
    console.error("Error verifying OTP:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

exports.getTransactionStatus = async (req, res) => {
  try {
    const { transactionId } = req.params;
    const transaction = await Transaction.findOne({ transactionId });

    if (!transaction) {
      return res
        .status(404)
        .json({ success: false, message: "Transaction not found" });
    }

    res.json({ success: true, status: transaction.status, transaction });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
