// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

// Import your pages (make sure these files exist)
import HomePage from "./pages/HomePage";
import ExplorePage from "./pages/ExplorePage";
import PackagesPage from "./pages/PackagesPage";
import ContactPage from "./pages/ContactPage";
import SignIn from "./components/SignIn";
import Register from "./components/Register";

function App() {
  return (
    <Router>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/packages" element={<PackagesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;
