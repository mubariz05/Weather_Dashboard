import "../styles/MapBanner.css";
import WeatherCard from "./WeatherCard";

export default function MapBanner() {
  return (
    <div className="map-banner">
      <div className="map-card">
        <WeatherCard />

        <div className="forecast-card">
          <div className="forecast-icon">
            <span>SAT</span>
            <img src="/icons/thunderstorm.png" alt="sat" />
            <span>10°</span>
          </div>

          <div className="forecast-icon">
            <span>SUN</span>
            <img src="/icons/rainy-sun.png" alt="sun" />
            <span>15°</span>
          </div>

          <div className="forecast-icon">
            <span>MON</span>
            <img src="/icons/sunny.png" alt="mon" />
            <span>11°</span>
          </div>

          <div className="forecast-icon">
            <span>TUE</span>
            <img src="/icons/rain.png" alt="tue" />
            <span>10°</span>
          </div>

          <div className="forecast-icon">
            <span>WED</span>
            <img src="/icons/sun.png" alt="wed" />
            <span>12°</span>
          </div>

          <div className="forecast-icon">
            <span>THU</span>
            <img src="/icons/cloudy-weather.png" alt="thu" />
            <span>10°</span>
          </div>
        </div>

        <div className="rain-graph">
          <img src="/icons/Chance og rain graph.svg" alt="Chance" />
        </div>
      </div>
    </div>
  );
}
