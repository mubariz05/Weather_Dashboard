import "../styles/MapBanner.css";
import WeatherCard from "./WeatherCard";
import {groupForecastByDay, getWeatherIconUrl, formatTemp} from "../utils/weatherUtils";

export default function MapBanner({ weather }) {
  const days = groupForecastByDay(weather.forecast);
  return (
    <div className="map-banner">
      <div className="map-card">
        <WeatherCard weather={weather} />

        <div className="forecast-card">
         {days.map((days,i)=>(
 
          <div className="forecast-icon" key={i}>
            <span>{days.day}</span>
            <img src={getWeatherIconUrl(days.icon)} alt={days.description} />
            <span>{formatTemp(days.max)}</span>
          </div>
         ))}
        </div>

        <div className="rain-graph">
          <img src="/icons/Chance og rain graph.svg" alt="Chance" />
        </div>
      </div>
    </div>
  );
}
