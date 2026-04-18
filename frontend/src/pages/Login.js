import React, { useState } from "react";
import "./../App.css";

function Login({ setAuth }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const login = async () => {
    if (!user || !pass) {
      alert("Please enter both username and password");
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      if (user === "jarvis" && pass === "2602") {
        setAuth(true);
      } else {
        alert("Invalid credentials");
        setIsLoading(false);
      }
    }, 800);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      login();
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    alert("Password reset link would be sent to your email.");
    // Add your forgot password logic here
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* LEFT SIDE - Brand/Info Section */}
        <div className="login-left">
          <div className="brand-content">
            <div className="brand-icon">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 4c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 13c-2.33 0-4.31-1.46-5.11-3.5h10.22c-.8 2.04-2.78 3.5-5.11 3.5z" fill="currentColor"/>
              </svg>
            </div>
            <h1>Welcome Back</h1>
            <p>Sign in to access your admin dashboard and manage your applications</p>
            <div className="features">
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>Secure Access</span>
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>24/7 Support</span>
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>Analytics Dashboard</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Login Form */}
        <div className="login-right">
          <div className="form-container">
            <div className="form-header">
              <h2>ADMIN LOGIN</h2>
            </div>

            <div className="input-group">
              <label htmlFor="username">Username</label>
              <div className="input-wrapper">
                <svg className="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/>
                </svg>
                <input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={user}
                  onChange={(e) => setUser(e.target.value)}
                  onKeyPress={handleKeyPress}
                  autoComplete="username"
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <svg className="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" fill="currentColor"/>
                </svg>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  onKeyPress={handleKeyPress}
                  autoComplete="current-password"
                />
                <button 
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input type="checkbox" /> 
                <span>Remember me</span>
              </label>
              {/* Fixed: Changed from <a href="#"> to <button> for accessibility */}
              <button 
                onClick={handleForgotPassword}
                className="forgot-link"
              >
                Forgot Password?
              </button>
            </div>

            <button 
              className="login-button" 
              onClick={login}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner"></span>
                  Logging in...
                </>
              ) : (
                'Login'
              )}
            </button>

            <div className="form-footer">
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;