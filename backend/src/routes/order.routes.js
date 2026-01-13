const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");
const orderController = require("../controllers/order.controller");

router.post("/order/create", authMiddleware, orderController.createOrder);
router.get("/order/my", authMiddleware, orderController.getMyOrders);
router.post(
  "/order/pay/:orderId",
  authMiddleware,
  orderController.markOrderAsPaid
);

module.exports = router;
