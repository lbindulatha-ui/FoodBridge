
import { Link, useNavigate } from "react-router-dom";
function Dashboard() {
  const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem("user");
  alert("Logged out successfully!");
  navigate("/");
};
  return (
    <div className="dashboard">
      <nav className="navbar">
        <h2>🌱 FoodBridge</h2>
        <button onClick={handleLogout}>Logout</button>
      </nav>

      <div className="dashboard-content">
        <h1>Welcome to FoodBridge!</h1>
        <p>Share Food, Spread Happiness ❤️</p>

        <div className="dashboard-cards">
          <div className="dash-card">
            <h2>🍱 Donate Food</h2>
            <p>Share extra food with people in need.</p>
            <Link to="/donate-food">
          <button>Donate Now</button>
       </Link>
          </div>

          <div className="dash-card">
            <h2>🔍 Find Food</h2>
            <p>Find available food near you.</p>
            <Link to="/find-food">
          <button>Find Now</button>
       </Link>
          </div>

          <div className="dash-card">
            <h2>📋 My Donations</h2>
            <p>View your donation history.</p>
            <Link to="/my-donations">
          <button>View Donations</button>
       </Link>
          </div>

          <div className="dash-card">
            <h2>👤 My Profile</h2>
            <p>Manage your account details.</p>
            <Link to="/profile">
  <Link to="/profile">
  <button>View Profile</button>
</Link>
</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
