import "../styles/WeatherTabs.css";

export default function WeatherTabs() {
  
  return (
    <div className="topBar">
      <div className="days">
        <span>Today</span>
        <span>Tomorrow</span>
        <span className="active">Next 7days</span>
      </div>

      <div className="weatherType">
        <button className="selected">Forecast</button>
        <button>Air Quality</button>
        <span className="rainText">Chance Of Rain</span>
      </div>
    </div>
  );
}
