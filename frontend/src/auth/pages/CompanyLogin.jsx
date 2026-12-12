
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/auth.css";

function CompanyLogin() {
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
      setError("Please enter your email and password.");
      return;
    }

    // Frontend demonstration only.
    const companyUser = {
      email: formData.email,
      role: "COMPANY",
    };

    localStorage.setItem("demoUser", JSON.stringify(companyUser));

    navigate("/company-dashboard");
  };

  return (
    <div className="auth-selection-page">

      {/* Header */}
      <header className="auth-header">
        <Link to="/" className="auth-brand">
          <span className="brand-icon">SP</span>
          Student Placement Portal
        </Link>

        <Link to="/login" className="login-back-link">
          Back to Login Options
        </Link>
      </header>

      {/* Main Section */}
      <main className="auth-main">

        <section className="student-login-container">

          <div className="student-login-heading">
            <div className="login-icon">🏢</div>

            <h1>Company Login</h1>

            <p>
              Welcome back! Access your company portal
              and manage recruitment activities.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="student-login-form">

            <div className="form-group">
              <label htmlFor="companyEmail">Company Email Address</label>

              <input
                type="email"
                id="companyEmail"
                name="email"
                placeholder="Enter your company email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="companyPassword">Password</label>

              <div className="password-input-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  id="companyPassword"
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

            <button
              type="submit"
              className="student-submit-button company-submit-button"
            >
              Sign In as Company
            </button>

          </form>

          <div className="student-register-link">
            New company?{" "}
            <Link to="/register/company">Register Your Company</Link>
          </div>

          <div className="student-login-footer">
            © 2026 Student Placement Portal
          </div>

        </section>

      </main>
    </div>
  );
}

export default CompanyLogin;
