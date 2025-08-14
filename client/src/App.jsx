import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import JobPost from "./pages/JobPost";
import FreelancerProfile from "./pages/FreelancerProfile";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/jobpost" element={<JobPost />} />
        <Route path="/freelancer/:id" element={<FreelancerProfile />} />
      </Routes>
    </Router>
  );
}

export default App;
