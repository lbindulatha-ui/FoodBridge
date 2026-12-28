
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const response = await API.post("/api/login", {
        email,
        password
      });

      alert(response.data.message);

// Save JWT token
localStorage.setItem(
  "token",
  response.data.token
);

// Save user details
localStorage.setItem(
  "user",
  JSON.stringify(response.data.user)
);

navigate("/dashboard");
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Login failed. Please try again."
      );
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>🌱 FoodBridge</h1>
        <h2>Welcome Back!</h2>
        <p>Login to your account</p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            required
          />

          <button type="submit">Login</button>
        </form>

        <p>
          Don't have an account?
          <Link to="/register"> Register</Link>
        </p>

        <Link to="/">Back to Home</Link>
      </div>
    </div>
  );
}

export default Login;
