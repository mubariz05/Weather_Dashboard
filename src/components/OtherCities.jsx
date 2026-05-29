import "../styles/OtherCities.css";

const OtherCities = () => {
  return (
    <div className="weatherContainer">
      <div className="weatherInfo">
        <div className="card">
          <span className="card-head">Wind Status</span>
          <img src="/icons/wind-status.svg" alt="wind" className="card-img" />
          <div className="card-footer row">
            <span className="value">7.50 km/h</span>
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
            <span className="value">84%</span>
            <span className="desc">The dew point is 27° right now</span>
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
            <span className="value">04 km</span>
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
          <div className="cities-card active">
            <div>
              <span className="country">China</span>
              <h3>Beijing</h3>
              <p>Cloudy</p>
            </div>
            <img src="/icons/rain.png" alt="weather" />
          </div>

          <div className="cities-card">
            <div>
              <span className="country">US</span>
              <h3>California</h3>
              <p>Windly</p>
            </div>
            <img src="/icons/cloudy-weather.png" alt="weather" />
          </div>

          <div className="cities-card">
            <div>
              <span className="country">Dubai</span>
              <h3>Arab Emirates</h3>
              <p>Mostly Sunny</p>
            </div>
            <img src="/icons/sunny.png" alt="weather" />
          </div>

          <div className="cities-card">
            <div>
              <span className="country">Canada</span>
              <h3>Charlottetown</h3>
              <p>Snow Shower</p>
            </div>
            <img src="/icons/snow.png" alt="weather" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtherCities;
