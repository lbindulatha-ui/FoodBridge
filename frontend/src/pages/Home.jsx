
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="app">
      <nav className="navbar">
        <h2>🌱 FoodBridge</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div>
          <Link to="/login">
            <button className="login-btn">Login</button>
          </Link>

          <Link to="/register">
            <button className="register-btn">Register</button>
          </Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Share Food,<br />Save Lives!</h1>

          <p>
            Help us reduce food waste and feed
            people in need. Every meal matters!
          </p>

          <div className="hero-buttons">

  <Link to="/donate-food">
    <button>Donate Food</button>
  </Link>

  <Link to="/find-food">
    <button>Find Food</button>
  </Link>

</div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=800"
            alt="Healthy food"
          />
        </div>
      </section>

      <footer>
        <p>
          © 2026 FoodBridge | Share Food, Spread Happiness ❤️
        </p>
      </footer>
    </div>
  );
}

export default Home;
