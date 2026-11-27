
import { useState } from "react";
import { Eye, EyeOff, LockKeyhole, ArrowUpRight } from "lucide-react";
import "./login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/admin/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Login failed. Please try again.");
        return;
      }

      // Clear any previously saved token
      localStorage.removeItem("adminToken");
      sessionStorage.removeItem("adminToken");

      // Save token according to Remember Me
      if (rememberMe) {
        localStorage.setItem("adminToken", data.token);
      } else {
        sessionStorage.setItem("adminToken", data.token);
      }

      // Open Admin Dashboard
      window.location.href = "/admin";

    } catch (error) {
      console.error("Login Error:", error);
      setMessage("Unable to connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-glow login-glow-one"></div>
      <div className="login-glow login-glow-two"></div>

      <div className="login-container">

        <div className="login-brand">
          <h1>ZENWOROX<span>.</span></h1>
          <p>CREATIVE DIGITAL AGENCY</p>
        </div>

        <div className="login-card">

          <div className="login-icon">
            <LockKeyhole size={24} />
          </div>

          <div className="login-heading">
            <h2>Welcome back</h2>
            <p>Sign in to access your workspace.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="login-field">
              <label htmlFor="admin-email">Email address</label>

              <input
                id="admin-email"
                type="email"
                placeholder="admin@zenworox.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="login-field">
              <label htmlFor="admin-password">Password</label>

              <div className="password-wrapper">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="forgot-password"
                onClick={() =>
                  setMessage("Password recovery will be added later.")
                }
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
              {!loading && <ArrowUpRight size={18} />}
            </button>

            {message && (
              <p className="login-message" role="status">
                {message}
              </p>
            )}

          </form>

          <div className="login-footer">
            <span></span>
            <p>SECURE ADMINISTRATOR ACCESS</p>
            <span></span>
          </div>

        </div>

        <p className="login-copyright">
          © 2026 ZENWOROX. All rights reserved.
        </p>

      </div>
    </div>
  );
}

export default Login;
