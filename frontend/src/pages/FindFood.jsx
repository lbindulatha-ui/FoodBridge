
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function FindFood() {
  const [donations, setDonations] = useState([]);
  const [showDonor, setShowDonor] = useState(null);

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    try {
      const response = await API.get("/api/donations");
      setDonations(response.data);
    } catch (error) {
      console.error("Failed to fetch donations:", error);
    }
  };

  return (
    <div className="find-food">

      <nav className="navbar">
        <h2>🌱 FoodBridge</h2>
        <Link to="/dashboard">Back to Dashboard</Link>
      </nav>

      <div className="find-container">
        <h1>Find Food 🍱</h1>
        <p>Find available food donations near you!</p>

        {donations.length === 0 ? (
          <p>No food donations available.</p>
        ) : (
          <div className="food-card-container">

            {donations.map((food) => (
              <div className="food-card" key={food.id}>

                <div className="food-details">
                  <h2>{food.food_name}</h2>

                  <p>📦 Quantity: {food.quantity}</p>
                  <p>📍 Location: {food.location}</p>
                  <p>🥗 Food Type: {food.food_type}</p>
                  <p>📝 Description: {food.description}</p>
                  <p>📌 Status: {food.status}</p>

                  <button
                    onClick={() =>
                      setShowDonor(
                        showDonor === food.id ? null : food.id
                      )
                    }
                  >
                    {showDonor === food.id
                      ? "Hide Details"
                      : "Contact Donor"}
                  </button>

                  {showDonor === food.id && (
                    <div className="donor-details">
                      <h3>Donor Details</h3>
                      <p>📞 Contact: {food.contact_number}</p>
                      <p>🍱 Food: {food.food_name}</p>
                    </div>
                  )}

                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default FindFood;
