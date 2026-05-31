import { useEffect, useState } from "react";
import "../styles/OtherCities.css";
import {
  calcDewPoint,
  capitalise,
  formatVisibility,
  formatWindSpeed,
  getWeatherIconUrl,
} from "../utils/weatherUtils";
import { getCurrentWeather } from "../services/weatherApi";

const OtherCities = ({ weather }) => {
  const { currentWeather } = weather;
  const CITIES = ["saatli", "Yasamal", "Binagadi", "Sumqayit"];
  const [citiesData, setCitiesData] = useState([]);

  useEffect(() => {
    Promise.all(CITIES.map((c) => getCurrentWeather(c)))
      .then(setCitiesData)
      .catch(console.error);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!currentWeather) return null;

  return (
    <div className="weatherContainer">
      <div className="weatherInfo">
        <div className="card">
          <span className="card-head">Wind Status</span>
          <img src="/icons/wind-status.svg" alt="wind" className="card-img" />
          <div className="card-footer row">
            <span className="value">
              {formatWindSpeed(currentWeather.wind.speed)}
            </span>
            <span className="desc">6.20 AM</span>
          </div>
        </div>

        <div className="card">
          <span className="card-head">UV Index</span>
          <img src="/icons/uv-index.svg" alt="uv" className="card-img" />
          <div className="card-footer">
            <span className="value">5.50 UV</span>
            <span className="desc">Moderate level</span>
          </div>
        </div>

        <div className="card">
          <span className="card-head">Humidity</span>
          <img
            src="/icons/huminidity.svg"
            alt="humidity"
            className="card-img"
          />
          <div className="card-footer">
            <span className="value">{currentWeather.main.humidity}%</span>
            <span className="desc">
              The dew point is{" "}
              {calcDewPoint(
                currentWeather.main.temp,
                currentWeather.main.humidity,
              )}
              ° right now
            </span>
          </div>
        </div>

        <div className="card">
          <span className="card-head">Visibility</span>
          <img
            src="/icons/visibility.png"
            alt="visibility"
            className="card-img"  
          />
          <div className="card-footer">
            <span className="value">
              {formatVisibility(currentWeather.visibility)}
            </span>
            <span className="desc">Haze is affecting visibility</span>
          </div>
        </div>
      </div>

      <div className="rightSide">
        <div className="imgDiv">
          <div className="overlay">
            <span className="bannerTitle">
              Explore global map of wind weather and ocean condition
            </span>
            <button>GET STARTED</button>
          </div>
        </div>
        <div className="citiesWeather">
          <div className="citiesWeather">
            {citiesData.map((city, i) => (
              <div className="cities-card" key={i}>
                <div>
                  <span className="country">{city.sys.country}</span>
                  <h3>{city.name}</h3>
                  <p>{capitalise(city.weather[0].description)}</p>
                </div>
                <img
                  src={getWeatherIconUrl(city.weather[0].icon)}
                  alt={city.weather[0].description}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtherCities;
