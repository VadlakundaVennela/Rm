import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    setError("");

    // Only require the user to enter both fields
    if (!email.trim() || !password.trim()) {
      setError("Please enter email and password.");
      return;
    }

    // Create a user automatically.
    // No checking against db.json users.
    const user = {
      id: Date.now().toString(),
      username: email.split("@")[0],
      email: email.trim(),
    };

    // Save logged-in user
    localStorage.setItem("user", JSON.stringify(user));

    // Go to home page
    navigate("/");
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        <h1>Login</h1>

        <p className="auth-subtitle">
          Login to Restaurant Management
        </p>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>

          {/* EMAIL */}
          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* PASSWORD */}
          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            className="auth-button"
          >
            Login
          </button>

        </form>

        <p className="auth-footer">
          Don't have an account?{" "}
          <Link to="/signup">
            Signup
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Login;