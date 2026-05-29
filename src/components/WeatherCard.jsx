import "../styles/WeatherCard.css";

export default function WeatherCard() {
  return (
    <div className="weather-card">
      <div className="wc-header">
        <span className="wc-day">Friday</span>
        <span className="wc-time">11:45 AM</span>
      </div>

      <div className="wc-main">
        <span className="wc-temp">16°</span>
        <div className="wc-icon">
          <img src="/icons/sunny-windy.svg" alt="" />
        </div>
      </div>

      <div className="wc-details">
        <div className="wc-col">
          <div className="wc-row">
            <span className="wc-label">Real Feel</span>
            <span className="wc-value">18°</span>
          </div>

          <div className="wc-row">
            <span className="wc-label">Wind N-E.</span>
            <span className="wc-value">6-7km/h</span>
          </div>

          <div className="wc-row">
            <span className="wc-label">Pressure</span>
            <span className="wc-value">100MB</span>
          </div>

          <div className="wc-row">
            <span className="wc-label">Humidity</span>
            <span className="wc-value">51%</span>
          </div>
        </div>

        <div className="wc-col wc-col--right">
          <div className="wc-row">
            <span className="wc-label">Sunrise</span>
            <span className="wc-value wc-bold">5:30AM</span>
          </div>

          <div className="wc-row">
            <span className="wc-label">Sunset</span>
            <span className="wc-value wc-bold">6:45</span>
          </div>
        </div>
      </div>
    </div>
  );
}
