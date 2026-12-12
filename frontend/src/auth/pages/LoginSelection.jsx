
import React from "react";
import { Link } from "react-router-dom";
import "../styles/auth.css";

// Login Selection Page
// Users select their account type before logging in.

function LoginSelection() {
  // Available login types and their respective routes.
  const loginOptions = [
    {
      id: 1,
      title: "Student Login",
      description:
        "Access your student profile, explore job opportunities, and track your applications.",
      icon: "🎓",
      path: "/login/student",
      button: "Continue as Student",
      className: "student-card",
    },
    {
      id: 2,
      title: "Company Login",
      description:
        "Manage your company profile, post job openings, and review student applications.",
      icon: "🏢",
      path: "/login/company",
      button: "Continue as Company",
      className: "company-card",
    },
    {
      id: 3,
      title: "Admin Login",
      description:
        "Manage students, companies, job postings, and placement activities.",
      icon: "🛡️",
      path: "/login/admin",
      button: "Continue as Admin",
      className: "admin-card",
    },
  ];

  return (
    <div className="auth-selection-page">

      {/* Header Section */}
      <header className="auth-header">
        <Link to="/" className="auth-brand">
          <span className="brand-icon">SP</span>
          <span>Student Placement Portal</span>
        </Link>

        <span className="header-tagline">
          Your Career Starts Here
        </span>
      </header>

      {/* Main Content */}
      <main className="auth-main">

        <section className="auth-heading">
          <span className="welcome-label">
            WELCOME TO YOUR FUTURE
          </span>

          <h1>
            Connect. Learn. <span>Get Placed.</span>
          </h1>

          <p>
            Select your account type to continue to the
            Student Placement Portal.
          </p>
        </section>

        {/* Login Options */}
        <section className="login-options">

          {loginOptions.map((option) => (
            <article
              className={`login-card ${option.className}`}
              key={option.id}
            >
              <div className="login-icon">
                {option.icon}
              </div>

              <h2>{option.title}</h2>

              <p>{option.description}</p>

              <Link
                to={option.path}
                className="login-button"
              >
                {option.button}
                <span aria-hidden="true"> →</span>
              </Link>
            </article>
          ))}

        </section>

        {/* Footer */}
        <footer className="auth-footer">
          <p>
            © {new Date().getFullYear()} Student Placement Portal.
            All rights reserved.
          </p>
        </footer>

      </main>
    </div>
  );
}

export default LoginSelection;
