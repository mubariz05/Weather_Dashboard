import { useState } from "react";
import "../styles/Navbar.css";

export default function Navbar({ weather }) {
  const { city, currentWeather } = weather;
  const [input, setInput] = useState("");
  const handleSearch = () => {
    if (input.trim()) weather.setCity(input.trim());
    setInput("");
  };
  return (
    <div className="navbar">
      <div className="leftPanel">
        <span className="btn-group">
          <img src="/icons/grid-outline.svg" alt="grid" />
        </span>
        <span className="btn-group">
          <img src="/icons/bildiris.svg" alt="grid" />
        </span>
        <div className="location">
          <img src="/icons/location.svg" alt="location" />
          <span>
            {city}, {currentWeather?.sys?.country}
          </span>
        </div>
      </div>

      <div className="searchBox">
        <img
          src="/icons/search.svg"
          alt="search"
          onClick={() => handleSearch()}
        />
        <input
          type="text"
          placeholder="Search"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
      </div>

      <div className="rightPanel">
        <div className="mod">
          <span className="moonDiv">
            <img src="/icons/moon-outline.svg" alt="moon" />
          </span>
        </div>

        <img src="/images/profile.jpg" alt="profile" className="profileImg" />
      </div>
    </div>
  );
}
