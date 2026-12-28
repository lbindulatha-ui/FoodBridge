

import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import DonateFood from "./pages/DonateFood";
import FindFood from "./pages/FindFood";
import MyDonations from "./pages/MyDonations";
import Profile from "./pages/Profile";
import ProtectedRoute from "./ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
     <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />

  <Route element={<ProtectedRoute />}>
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/donate-food" element={<DonateFood />} />
    <Route path="/find-food" element={<FindFood />} />
    <Route path="/my-donations" element={<MyDonations />} />
    <Route path="/profile" element={<Profile />} />
  </Route>
</Routes>
    </BrowserRouter>
  );
}

export default App;
