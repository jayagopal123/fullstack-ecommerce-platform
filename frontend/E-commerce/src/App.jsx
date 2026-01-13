import { Routes, Route } from "react-router-dom";
import UserRegister from "./pages/auth/Register";
import UserLogin from "./pages/auth/UserLogin";
import Navbar from "./components/Navbar";
import Home from "./pages/home/Home";
import ProductDetails from "./pages/product/ProductDetails";
import Cart from "./pages/cart/Cart";
import Orders from "./pages/orders/Orders";
import CheckoutPage from "./pages/CheckoutPage";
import PaymentResult from "./pages/PaymentResult";

function App() {
  return (
    <Routes>
      <Route path="/register" element={<UserRegister />} />
      <Route path="/login" element={<UserLogin />} />
      <Route
        path="/"
        element={
          <div>
            <Navbar />
            <Home />
          </div>
        }
      />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/orders" element={<Orders />} />
      <Route
        path="/checkout"
        element={
          <div>
            <Navbar />
            <CheckoutPage />
          </div>
        }
      />
      <Route
        path="/payment-result"
        element={
          <div>
            <Navbar />
            <PaymentResult />
          </div>
        }
      />
    </Routes>
  );
}

export default App;
