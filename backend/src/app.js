const express = require("express");
const app = express();
const authRoutes = require("./routes/auth.routes");
const orderRoutes = require("./routes/order.routes");
const cors = require("cors");
const productRoutes = require("./routes/product.routes");
const cartRoutes = require("./routes/cart.routes");
const cookieParser = require("cookie-parser");
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", authRoutes);
app.use("/api", productRoutes);
app.use("/api", cartRoutes);
app.use("/api", orderRoutes);
const paymentRoutes = require("./routes/payment.routes");
app.use("/api/payment", paymentRoutes);
module.exports = app;
