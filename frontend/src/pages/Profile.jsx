
import { Link } from "react-router-dom";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>🌱 FoodBridge</h1>
        <h2>My Profile</h2>

        {user ? (
          <>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
          </>
        ) : (
          <p>Please login to view your profile.</p>
        )}

        <Link to="/dashboard">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default Profile;
