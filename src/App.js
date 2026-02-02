import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./composant/login";

function Dashboard() {
  return <h1>Bienvenue au Dashboard 🚀</h1>;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
