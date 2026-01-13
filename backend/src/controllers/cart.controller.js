const User = require("../models/userModel");

const addToCart = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.userId;
    console.log("USER ID:", req.userId);
    console.log("BODY:", req.body);

    if (!productId) {
      return res.status(400).json({
        message: "Product ID is required",
      });
    }

    // find user
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // check if product already in cart
    const cartItem = user.cart.find(
      (item) => item.product.toString() === productId
    );

    if (cartItem) {
      // increase quantity
      cartItem.quantity += 1;
    } else {
      // add new product
      user.cart.push({
        product: productId,
        quantity: 1,
      });
    }

    await user.save();

    return res.status(200).json({
      message: "Product added to cart",
      cart: user.cart,
    });
  } catch (error) {
    console.error("ADD TO CART ERROR:", error);
    return res.status(500).json({
      message: "Server error",
    });
  }
};

const getCart = async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate("cart.product");
    if (!user) {
      res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ cart: user.cart });
  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
};


const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;

    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.cart = user.cart.filter(
      (item) => item.product.toString() !== productId
    );

    await user.save();

    return res.status(200).json({
      message: "Item removed from cart",
      cart: user.cart,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};


module.exports = { addToCart,getCart,removeFromCart};
