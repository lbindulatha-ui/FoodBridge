
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function DonateFood() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
  food_name: "",
  quantity: "",
  location: "",
  description: "",
  contact_number: "",
  food_type: "Veg"
});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const user = JSON.parse(localStorage.getItem("user"));

if (!user?.id) {
  alert("Please login first!");
  navigate("/login");
  return;
}

const response = await API.post("/api/donations", {
  ...formData
});

      alert(response.data.message);

      setFormData({
  food_name: "",
  quantity: "",
  location: "",
  description: "",
  contact_number: "",
  food_type: "Veg"
});
      navigate("/dashboard");

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Food Donation Failed"
      );
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>🌱 FoodBridge</h1>
        <h2>Donate Food</h2>
        <p>Share food and spread happiness!</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="food_name"
            placeholder="Enter Food Name"
            value={formData.food_name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="quantity"
            placeholder="Enter Quantity"
            value={formData.quantity}
            onChange={handleChange}
            required
          />

<select
  name="food_type"
  value={formData.food_type}
  onChange={handleChange}
  required
>
  <option value="Veg">Veg</option>
  <option value="Non-Veg">Non-Veg</option>
</select>

          <input
            type="text"
            name="location"
            placeholder="Enter Location"
            value={formData.location}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Enter Food Description"
            value={formData.description}
            onChange={handleChange}
          />

          <input
            type="tel"
            name="contact_number"
            placeholder="Enter Contact Number"
            value={formData.contact_number}
            onChange={handleChange}
            required
          />

          <button type="submit">Submit Donation</button>
        </form>

        <Link to="/dashboard">Back to Dashboard</Link>
      </div>
    </div>
  );
}

export default DonateFood;
