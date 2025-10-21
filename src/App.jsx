import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Header from "./components/Header";
import LogoGlitch from "./components/LogoGlitch"; // ✅ Ajout du logo glitch
import "./styles/index.css";
import "./styles/LogoGlitch.css"; // ✅ Ajout du style glitch

export default function App() {
return (
<>
<div className="fade-in">
<LogoGlitch /> {/* ✅ Logo glitch avec fade-in */}
</div>
<Header />
<main>
<Routes>
<Route path="/" element={<Home />} />
</Routes>
</main>
</>
);
}