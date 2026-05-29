import Navbar from "./components/Navbar";
import WeatherTabs from "./components/WeatherTabs";
import MapBanner from "./components/MapBanner";
import ChanceOfRain from "./components/ChanceOfRain";
import OtherCities from "./components/OtherCities";

const App = () => {
  return (
    <div>
      <Navbar />
      <WeatherTabs />
      <MapBanner />
      <ChanceOfRain />
      <OtherCities />
    </div>
  );
};

export default App;
