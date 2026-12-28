
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function MyDonations() {
  const [donations, setDonations] = useState([]);
  const [editDonation, setEditDonation] = useState(null);

  useEffect(() => {
    fetchDonations();
  }, []);

   const fetchDonations = async () => {
  try {
   const user = JSON.parse(localStorage.getItem("user"));

if (!user || !user.id) {
  alert("Please login first!");
  return;
}

const response = await API.get("/api/my-donations", {
  params: { user_id: user.id }
});

    setDonations(response.data);
  } catch (error) {
    console.error("Failed to fetch donations:", error);
  }
};

  const handleEdit = (food) => {
    setEditDonation({ ...food });
  };

   const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this donation?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await API.delete(`/api/donations/${id}`);

      alert(response.data.message);
      fetchDonations();

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to delete donation"
      );
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const response = await API.put(
        `/api/donations/${editDonation.id}`,
        editDonation
      );

      alert(response.data.message);
      setEditDonation(null);
      fetchDonations();

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to update donation"
      );
    }
  };

    
  return (
    <div className="find-food">
      <nav className="navbar">
        <h2>🌱 FoodBridge</h2>
        <Link to="/dashboard">Back to Dashboard</Link>
      </nav>

      <div className="find-container">
        <h1>📋 My Donations</h1>
        <p>View your food donation history!</p>
        {editDonation && (
  <form onSubmit={handleUpdate} className="food-form">
    <h2>✏️ Edit Food Donation</h2>

    <input
      type="text"
      placeholder="Food Name"
      value={editDonation.food_name || ""}
      onChange={(e) =>
        setEditDonation({
          ...editDonation,
          food_name: e.target.value
        })
      }
      required
    />

    <input
      type="text"
      placeholder="Quantity"
      value={editDonation.quantity || ""}
      onChange={(e) =>
        setEditDonation({
          ...editDonation,
          quantity: e.target.value
        })
      }
      required
    />

    <input
      type="text"
      placeholder="Location"
      value={editDonation.location || ""}
      onChange={(e) =>
        setEditDonation({
          ...editDonation,
          location: e.target.value
        })
      }
      required
    />

    <input
      type="text"
      placeholder="Contact Number"
      value={editDonation.contact_number || ""}
      onChange={(e) =>
        setEditDonation({
          ...editDonation,
          contact_number: e.target.value
        })
      }
      required
    />

    <textarea
      placeholder="Description"
      value={editDonation.description || ""}
      onChange={(e) =>
        setEditDonation({
          ...editDonation,
          description: e.target.value
        })
      }
    />

    <select
      value={editDonation.food_type || "Veg"}
      onChange={(e) =>
        setEditDonation({
          ...editDonation,
          food_type: e.target.value
        })
      }
    >
      <option value="Veg">Veg</option>
      <option value="Non-Veg">Non-Veg</option>
    </select>

    <button type="submit">Update Donation</button>

    <button
      type="button"
      onClick={() => setEditDonation(null)}
    >
      Cancel
    </button>
  </form>
)}

        {donations.length === 0 ? (
          <p>No donations found.</p>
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
                  <button onClick={() => handleEdit(food)}>
                   ✏️ Edit Donation
                  </button>
                  <button onClick={() => handleDelete(food.id)}>
                🗑️ Delete Donation
       </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyDonations;
