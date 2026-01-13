const express = require("express");
const {
  initiatePayment,
  validateOTP,
  getTransactionStatus,
} = require("../controllers/payment.controller");

const router = express.Router();

router.post("/initiate", initiatePayment);
router.post("/validate-otp", validateOTP);
router.get("/status/:transactionId", getTransactionStatus);

module.exports = router;
