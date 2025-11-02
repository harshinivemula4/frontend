import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// ✅ Correct imports (since your folder is directly under src/)
import Home from "./components/Home";
import Patients from "./components/Patients";
import Appointments from "./components/Appointments";
import Doctors from "./components/Doctors";
import Services from "./components/Services";
import Contact from "./components/Contact";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/patients" element={<Patients />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
};

export default App;
