
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());
// JWT Authentication Middleware
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "Access denied. Please login first."
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
};

// Home route
app.get("/", (req, res) => {
  res.send("FoodBridge Backend is Running!");
});

// Database test
app.get("/api/db-test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({
      message: "FoodBridge Database Connected!",
      time: result.rows[0].now
    });
  } catch (error) {
    res.status(500).json({ error: "Database connection failed" });
  }
});

// User Registration
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email",
      [name, email, hashedPassword]
    );

    res.status(201).json({
      message: "Registration Successful!",
      user: result.rows[0]
    });

  } catch (error) {
    console.error(error);

    if (error.code === "23505") {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    res.status(500).json({
      message: "Registration failed"
    });
  }
});

// User Login
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        message: "User not found. Please register first."
      });
    }

    const user = result.rows[0];

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid password"
      });
    }

   const token = jwt.sign(
  { id: user.id },
  process.env.JWT_SECRET,
  { expiresIn: "1h" }
);

res.json({
  message: "Login Successful!",
  token,
  user: {
    id: user.id,
    name: user.name,
    email: user.email
  }
});

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Login failed"
    });
  }
});


 // Add Food Donation - JWT Protected
app.post("/api/donations", verifyToken, async (req, res) => {
  try {
    const {
      food_name,
      quantity,
      location,
      description,
      contact_number,
      food_type
    } = req.body;

    if (!food_name || !quantity || !location || !contact_number) {
      return res.status(400).json({
        message: "Please fill all required fields"
      });
    }

    const user_id = req.user.id;

    const result = await pool.query(
      `INSERT INTO food_donations
      (food_name, quantity, location, description,
       contact_number, food_type, user_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *`,
      [
        food_name,
        quantity,
        location,
        description,
        contact_number,
        food_type || "Veg",
        user_id
      ]
    );

    res.status(201).json({
      message: "Food Donation Successful!",
      donation: result.rows[0]
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Food Donation Failed"
    });
  }
});



// Get All Food Donations - Find Food
app.get("/api/donations", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM food_donations ORDER BY id DESC"
    );

    res.status(200).json(result.rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch food donations"
    });
  }
});


// Get User Donations - My Donations
app.get("/api/my-donations", verifyToken, async (req, res) => {
  try {
    const user_id = req.user.id;

    const result = await pool.query(
      `SELECT * FROM food_donations
       WHERE user_id = $1
       ORDER BY id DESC`,
      [user_id]
    );

    res.status(200).json(result.rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch user donations"
    });
  }
});
 

 // Delete Food Donation - JWT Protected
app.delete("/api/donations/:id", verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const user_id = req.user.id;

    const result = await pool.query(
      `DELETE FROM food_donations
       WHERE id = $1 AND user_id = $2
       RETURNING *`,
      [id, user_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Donation not found or unauthorized"
      });
    }

    res.json({
      message: "Food Donation Deleted Successfully!",
      donation: result.rows[0]
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to delete donation"
    });
  }
});


 // Update Food Donation - JWT Protected
app.put("/api/donations/:id", verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const user_id = req.user.id;

    const {
      food_name,
      quantity,
      location,
      description,
      contact_number,
      food_type,
      status
    } = req.body;

    const result = await pool.query(
      `UPDATE food_donations
       SET food_name = $1,
           quantity = $2,
           location = $3,
           description = $4,
           contact_number = $5,
           food_type = $6,
           status = COALESCE($7, status)
       WHERE id = $8 AND user_id = $9
       RETURNING *`,
      [
        food_name,
        quantity,
        location,
        description,
        contact_number,
        food_type,
        status || null,
        id,
        user_id
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Donation not found or unauthorized"
      });
    }

    res.json({
      message: "Food Donation Updated Successfully!",
      donation: result.rows[0]
    });

   } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to update donation"
    });
  }
});

// Start Backend Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});