
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/auth.css";

function StudentRegister() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    college: "",
    course: "",
    password: "",
    confirmPassword: "",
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

    if (Object.values(formData).some((value) => !value.trim())) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Frontend demonstration only.
    // Real registration will be connected to a backend later.
    const student = {
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      college: formData.college,
      course: formData.course,
      role: "STUDENT",
    };

    const students = JSON.parse(
      localStorage.getItem("demoStudents") || "[]"
    );

    if (
      students.some(
        (existingStudent) =>
          existingStudent.email.toLowerCase() ===
          student.email.toLowerCase()
      )
    ) {
      setError("An account with this email already exists.");
      return;
    }

    students.push(student);

    localStorage.setItem("demoStudents", JSON.stringify(students));

    alert("Registration completed successfully! Please log in.");

    navigate("/login/student");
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

      {/* Registration Section */}
      <main className="auth-main">

        <section className="student-register-container">

          <div className="student-login-heading">
            <div className="login-icon">🎓</div>

            <h1>Create Student Account</h1>

            <p>
              Register today and take the next step towards
              your career.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="student-register-form">

            <div className="register-form-grid">

              <div className="form-group">
                <label htmlFor="fullName">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="10-digit phone number"
                  maxLength="10"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="college">College Name</label>
                <input
                  type="text"
                  id="college"
                  name="college"
                  placeholder="Enter your college"
                  value={formData.college}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="course">Course / Department</label>
                <input
                  type="text"
                  id="course"
                  name="course"
                  placeholder="e.g. B.Tech Computer Science"
                  value={formData.course}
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
                    placeholder="Minimum 8 characters"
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

              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
              </div>

            </div>

            {error && <p className="form-error">{error}</p>}

            <button type="submit" className="student-submit-button">
              Create Account
            </button>

          </form>

          <div className="student-register-link">
            Already have an account?{" "}
            <Link to="/login/student">Sign In</Link>
          </div>

          <div className="student-login-footer">
            © 2026 Student Placement Portal
          </div>

        </section>

      </main>
    </div>
  );
}

export default StudentRegister;

