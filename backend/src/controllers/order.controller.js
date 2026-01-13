const User = require("../models/userModel");
const Order = require("../models/orderModel");

const createOrder = async (req, res) => {
  try {
    // 1️⃣ Find user with cart
    const user = await User.findById(req.userId).populate("cart.product");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.cart || user.cart.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // 2️⃣ Convert cart → order items (SNAPSHOT)
    const orderItems = user.cart.map((item) => ({
      product: item.product._id,
      title: item.product.title,
      price: item.product.price,
      image: item.product.image,
      quantity: item.quantity,
    }));

    // 3️⃣ Calculate total amount
    const totalAmount = orderItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    // 4️⃣ Create order
    const order = await Order.create({
      user: req.userId,
      items: orderItems,
      totalAmount,
      paymentStatus: "pending",
      orderStatus: "placed",
    });

    // 5️⃣ Clear cart (important)
    user.cart = [];
    await user.save();

    // 6️⃣ Respond
    return res.status(201).json({
      message: "Order created successfully",
      order,
    });
  } catch (error) {
    console.error("CREATE ORDER ERROR:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userId }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      orders,
    });
  } catch (error) {
    console.error("GET ORDERS ERROR:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
const markOrderAsPaid = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findOne({
      _id: orderId,
      user: req.userId, // security check
    });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (order.paymentStatus === "paid") {
      return res.status(400).json({ message: "Order already paid" });
    }

    order.paymentStatus = "paid";
    order.orderStatus = "processing";

    await order.save();

    return res.status(200).json({
      message: "Payment successful",
      order,
    });
  } catch (error) {
    console.error("PAYMENT ERROR:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

module.exports = { createOrder, getMyOrders , markOrderAsPaid };
