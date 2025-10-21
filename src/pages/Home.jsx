import React, { useEffect, useRef, useState } from "react";
import epCover from "../assets/lux-in-tenebris.png";
import vandiTag from "../assets/vandi-tag.png"; // logo graffiti
import "../styles/Home.css";

export default function Home() {
const [showIntro, setShowIntro] = useState(true);
const [isFading, setIsFading] = useState(false);
const audioRef = useRef(null);
const fadeIntervalRef = useRef(null);

useEffect(() => {
if (typeof window !== "undefined") {
try {
const startFadeTimeout = setTimeout(() => {
setIsFading(true);
}, 2500);

const hideIntroTimeout = setTimeout(() => {
setShowIntro(false);
}, 4200);

return () => {
clearTimeout(startFadeTimeout);
clearTimeout(hideIntroTimeout);
};
} catch (e) {
setTimeout(() => setShowIntro(false), 4200);
}
}
}, []);

return (
<div className="home">
<div className="home-container">
{/* Intro */}
{showIntro && (
<div className={`intro-screen ${isFading ? "fade-out" : ""}`}>
<h1 className={`intro-title ${isFading ? "fade-intro-title" : ""}`}>
LUX IN TENEBRIS
</h1>
<h2 className={`subtitle ${isFading ? "fade-intro-subtitle" : ""}`}>
“La lumière naît du chaos — Vandi le Sale”
</h2>
</div>
)}

{/* Corps du site */}
{!showIntro && (
<div className="main-content fade-in">
<section className="hero">
{/* === LOGO AU-DESSUS DE LA COVER === */}
<img src={vandiTag} alt="Vandi Tag" className="vandi-tag-over" />

{/* === COVER EP === */}
<img
src={epCover}
alt="Lux In Tenebris Cover"
className="ep-cover"
/>

<h3 className="section-title">
EP OFFICIEL — DISPONIBLE LE 7 NOVEMBRE 2025
</h3>
<p className="ep-title">Vandi le Sale — LUX IN TENEBRIS</p>

{/* === PLAYER EP === */}
<div className="player-wrapper">
<iframe
width="100%"
height="160"
scrolling="no"
frameBorder="no"
allow="autoplay"
src="https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/vandi-records/sets/lux-in-tenebris&color=%23ff5500&auto_play=false&show_comments=false&show_user=false"
title="SoundCloud player"
></iframe>

<div className="player-glow"></div>
<p className="player-caption">Écoute l’EP officiel sur SoundCloud 💀</p>
</div>
</section>

<section className="about-section">
<h3 className="about-title glitch-text">
À propos de Vandi Records
</h3>
<p className="about-text">
Label né de la nuit, forgé dans les entrailles de Poitiers.
Chaque son est un rituel, chaque mot un cri.
“Lux in Tenebris” est notre serment : faire jaillir la lumière du chaos.
<br />
<br />— Vandi le Sale & Nadir 💀
</p>
</section>

<footer className="footer">
© 2025 Vandi Records — Lux in Tenebris
<br />
Underground Poitiers // Crafted with 💀 by Nadir & Vandi
</footer>
</div>
)}
</div>
</div>
);
}