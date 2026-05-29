import "../styles/Navbar.css";

export default function Navbar() {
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
          <span>Baku, Azerbaijan</span>
        </div>
      </div>

      <div className="searchBox">
        <img src="/icons/search.svg" alt="search" />
        <input type="text" placeholder="Search" />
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
