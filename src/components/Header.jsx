import React from "react";
import "../styles/header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="logo">VANDI RECORDS</div>
      <nav className="nav">
        <a href="/" className="nav-link">Accueil</a>
        <a href="https://on.soundcloud.com/O0X0mFPvR4vGiTnTfm" target="_blank" rel="noreferrer" className="nav-link">
          SoundCloud
        </a>
        <a href="mailto:vandirecords@gmail.com" className="nav-link">Contact</a>
      </nav>
    </header>
  );
}
