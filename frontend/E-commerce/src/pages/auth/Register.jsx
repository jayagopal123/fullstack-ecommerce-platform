import { useLayoutEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import axios from "axios";
import "./auth.css";

const UserRegister = () => {
  const pageRef = useRef(null);
  const Navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  // 🎬 GSAP animation (logic only)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
          duration: 0.8,
        },
      });

      tl.from(".register-card", { opacity: 0 })
        .from(".register-title", { y: 40, opacity: 0 }, "-=0.4")
        .from(".form-group", { y: 30, opacity: 0, stagger: 0.12 }, "-=0.3")
        .from(".register-btn", { y: 20, opacity: 0, scale: 0.95 }, "-=0.2");
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // 🔄 input handler (maps directly to backend)
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 📡 submit handler (SPA style)
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:3000/api/user/register", formData, {
        withCredentials: true,
      });
      alert("Registration successful!");
      Navigate("/login");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div ref={pageRef} className="auth-wrapper">
      <div className="auth-card register-card">
        <h1 className="auth-title register-title">User Registration</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <input
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <button className="register-btn" type="submit">
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserRegister;
