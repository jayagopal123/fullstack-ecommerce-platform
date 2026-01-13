import React, { useEffect, useRef, useState } from "react";
import "./login.css";
import axios from "axios";
import { gsap } from "gsap";
import { Link, useNavigate, useLocation } from "react-router-dom";

const UserLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const cardRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const inputsRef = useRef([]);
  const buttonRef = useRef(null);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        cardRef.current,
        { opacity: 0, y: 40, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6 }
      )
        .from(titleRef.current, { opacity: 0, y: 10, duration: 0.3 }, "-=0.3")
        .from(
          subtitleRef.current,
          { opacity: 0, y: 10, duration: 0.3 },
          "-=0.2"
        )
        .from(
          inputsRef.current,
          { opacity: 0, y: 10, duration: 0.35, stagger: 0.1 },
          "-=0.2"
        )
        .from(
          buttonRef.current,
          { opacity: 0, y: 10, duration: 0.35 },
          "-=0.2"
        );
    });

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3000/api/user/login", formData, {
        withCredentials: true,
      });
      alert("Login successful");
      // Redirect to returnUrl if present, otherwise go to home
      const returnUrl = location.state?.returnUrl || "/";
      navigate(returnUrl);
    } catch {
      alert("Login failed");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card" ref={cardRef}>
        <h2 className="login-title" ref={titleRef}>
          Welcome Back
        </h2>
        <p className="login-subtitle" ref={subtitleRef}>
          Login to your account
        </p>

        <form onSubmit={handleSubmit}>
          <div
            className="login-group"
            ref={(el) => (inputsRef.current[0] = el)}
          >
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              onChange={handleChange}
            />
          </div>

          <div
            className="login-group"
            ref={(el) => (inputsRef.current[1] = el)}
          >
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              onChange={handleChange}
            />
          </div>

          <button className="login-btn" ref={buttonRef}>
            Login
          </button>
        </form>

        <p className="login-footer">
          Don’t have an account?{" "}
          <Link to="/register">
            <span>Register</span>
          </Link>
        </p>
      </div>
    </div>
  );
};

export default UserLogin;
