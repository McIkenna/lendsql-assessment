import React, { useState } from "react";
import "../css/Login.scss";
import login_img from "../assets/pablo-sign-in 1.svg";
import { useNavigate } from "react-router";
import unionImg from "../assets/Union.png";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!validatePassword(password)) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Handle auth logic here
      navigate("/Dashboard");
      console.log("Login attempted:", { email });
    }, 1500);
  };

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePassword = (password: string) => {
    return password.length >= 6;
  };

  return (
    <div className="login-page">
      {/* Left Panel */}
      <div className="login-page__left">
        <div className="login-page__logo">
          <img src={unionImg} alt="Logo" className="login-page__logo-img" />
          <p className="login-page__logo-text">lendsqr</p>
        </div>

        <div className="login-page__illustration">
          <img
            src={login_img}
            alt="Sign in illustration"
            className="login-page__illustration-img"
          />
        </div>
      </div>

      {/* Right Panel */}
      <div className="login-page__right">
        <div className="login-page__form-container">
          <h1 className="login-page__welcome">Welcome!</h1>
          <p className="login-page__subtitle">Enter details to login.</p>

          {error && (
            <div className="login-page__error" role="alert">
              {error}
            </div>
          )}

          <form className="login-page__form" onSubmit={handleSubmit} noValidate>
            <div className="login-page__field">
              <input
                type="email"
                id="email"
                className="login-page__input"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="login-page__field login-page__field--password">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                className="login-page__input"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="login-page__toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>

            <a href="/forgot-password" className="login-page__forgot">
              FORGOT PASSWORD?
            </a>

            <button
              type="submit"
              className={`login-page__submit ${isLoading ? "login-page__submit--loading" : ""}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="login-page__spinner" />
              ) : (
                "LOG IN"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
