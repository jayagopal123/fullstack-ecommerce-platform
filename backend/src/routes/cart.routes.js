const express = require("express");
const router = express.Router();    

const cartController = require("../controllers/cart.controller");
const authMiddleware = require("../middlewares/auth.middleware");

router.post("/cart/add", authMiddleware, cartController.addToCart);
router.get("/cart",authMiddleware, cartController.getCart);
router.delete("/cart/remove/:productId",authMiddleware, cartController.removeFromCart);
module.exports = router;