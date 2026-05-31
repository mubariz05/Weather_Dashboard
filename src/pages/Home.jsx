import Navbar from "../components/Navbar";
import WeatherTabs from "../components/WeatherTabs";
import MapBanner from "../components/MapBanner";
import ChanceOfRain from "../components/ChanceOfRain";
import OtherCities from "../components/OtherCities";

const Home = ({ weather }) => {
  return (
    <>
      <Navbar weather={weather} />
      <WeatherTabs weather={weather} />
      <MapBanner weather={weather} />
      <ChanceOfRain weather={weather} />
      <OtherCities weather={weather} />
    </>
  );
};
export default Home;
