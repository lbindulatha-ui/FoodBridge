# 🍱 FoodBridge – Food Donation Platform

**Share Food, Spread Happiness ❤️**

FoodBridge is a food donation platform that connects food donors with people in need. It helps reduce food waste by allowing users to donate extra food and find available food donations.

## 🚀 Features

- User Registration and Login
- JWT Authentication
- Donate Food
- Find Available Food
- View My Donations
- Edit Food Donations
- Delete Food Donations
- User Profile Management

## 💻 Technologies Used

**Frontend**
- React.js
- JavaScript
- CSS
- Axios

**Backend**
- Node.js
- Express.js
- JWT Authentication
- Bcrypt

**Database**
- PostgreSQL

## 📂 Project Structure

```text
FoodBridge/
├── backend/
│   ├── db.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── .gitignore
└── package.json
```

## ⚙️ Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/lbindulatha-ui/FoodBridge.git
```

2. Open the project folder:

```bash
cd FoodBridge
```

3. Install backend dependencies:

```bash
cd backend
npm install
```

4. Configure your backend `.env` file with your PostgreSQL database credentials and JWT secret.

5. Start the backend:

```bash
node server.js
```

6. Open another terminal and install frontend dependencies:

```bash
cd frontend
npm install
npm run dev
```

7. Open the frontend URL shown in your terminal.

## 🔐 Security

- Password hashing using bcrypt.
- JWT-based user authentication.
- Protected donation operations.
- User-based donation ownership checks.
- Environment variables excluded from Git.

## 🎯 Project Goal

To reduce food waste and support people in need by making food donation simple, accessible, and effective.

## 👩‍💻 Developer

**Bindulatha**

GitHub: https://github.com/lbindulatha-ui

---

⭐ If you like this project, consider giving it a star!

