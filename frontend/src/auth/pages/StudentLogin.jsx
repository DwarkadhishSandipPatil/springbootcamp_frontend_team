
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/auth.css";

function StudentLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError("Please enter both email and password.");
      return;
    }

    // Frontend demonstration only.
    // Real authentication will be connected later.
    const demoUser = {
      email: formData.email,
      role: "STUDENT",
    };

    localStorage.setItem("demoUser", JSON.stringify(demoUser));

    navigate('/student');
  };

  return (
    <div className="auth-selection-page">

      <header className="auth-header">
        <Link to="/" className="auth-brand">
          <span className="brand-icon">SP</span>
          Student Placement Portal
        </Link>

        <Link to="/login" className="login-back-link">
          Back to Login Options
        </Link>
      </header>

      <main className="auth-main">

        <section className="student-login-container">

          <div className="student-login-heading">
            <div className="login-icon">🎓</div>

            <h1>Student Login</h1>

            <p>
              Welcome back! Sign in to explore career opportunities.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="student-login-form">

            <div className="form-group">
              <label htmlFor="email">Email Address</label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your registered email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>

              <div className="password-input-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="login-form-options">
              <label className="remember-option">
                <input type="checkbox" />
                Remember me
              </label>

              <Link to="/forgot-password">
                Forgot Password?
              </Link>
            </div>

            {error && (
              <p className="form-error">{error}</p>
            )}

            <button type="submit" className="student-submit-button">
              Sign In
            </button>

          </form>

          <div className="student-register-link">
            Don't have an account?{" "}
            <Link to="/register/student">Create Account</Link>
          </div>

          <div className="student-login-footer">
            © 2026 Student Placement Portal
          </div>

        </section>

      </main>
    </div>
  );
}

export default StudentLogin;
