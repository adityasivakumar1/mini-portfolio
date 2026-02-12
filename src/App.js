import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects ";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  const [profile , setProfile] =
useState({
    name: "",
    bio: ""
});
  return (
    <Router>
      <div>

        {/* Navbar visible on all pages */}
        <Navbar />

        {/* Routes for pages */}
        <Routes>
          <Route path="/" element={<Home profile={profile} />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
        </Routes>

        {/* Footer visible on all pages */}
        <Footer />

      </div>
    </Router>
  );
}

export default App;