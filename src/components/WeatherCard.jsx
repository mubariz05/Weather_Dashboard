import {
  formatTemp,
  formatWindSpeed,
  getWindDirection,
  formatPressure,
  formatSunTime,
  getWeatherIconUrl,
} from "../utils/weatherUtils";
import "../styles/WeatherCard.css";

export default function WeatherCard({ weather }) {
  const { currentWeather } = weather;

  if (!currentWeather) {
    return null;
  }

  const { main, wind, sys, timezone, weather: w } = currentWeather;

  return (
    <div className="weather-card">
      <div className="wc-header">
        <span className="wc-day">
          {new Date().toLocaleDateString("en-US", { weekday: "long" })}
        </span>
        <span className="wc-time">
          {new Date().toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>

      <div className="wc-main">
        <span className="wc-temp">{formatTemp(main.temp)}</span>
        <div className="wc-icon">
          <img src={getWeatherIconUrl(w[0].icon)} alt={w[0].description} />
        </div>
      </div>

      <div className="wc-details">
        <div className="wc-col">
          <div className="wc-row">
            <span className="wc-label">Real Feel</span>
            <span className="wc-value">{formatTemp(main.feels_like)}</span>
          </div>

          <div className="wc-row">
            <span className="wc-label">Wind {getWindDirection(wind.deg)}</span>
            <span className="wc-value">{formatWindSpeed(wind.speed)}</span>
          </div>

          <div className="wc-row">
            <span className="wc-label">Pressure</span>
            <span className="wc-value">{formatPressure(main.pressure)}</span>
          </div>

          <div className="wc-row">
            <span className="wc-label">Humidity</span>
            <span className="wc-value">{main.humidity}%</span>
          </div>
        </div>

        <div className="wc-col wc-col--right">
          <div className="wc-row">
            <span className="wc-label">Sunrise</span>
            <span className="wc-value wc-bold">{formatSunTime(sys.sunrise, timezone)}</span>
          </div>

          <div className="wc-row">
            <span className="wc-label">Sunset</span>
            <span className="wc-value wc-bold">{formatSunTime(sys.sunset, timezone)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
