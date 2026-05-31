import { useWeather } from "./hooks/useWeather";
import Home from "./pages/Home";

const App = () => {
  const weather = useWeather();

  console.log(weather);
  return (
    <>
      <Home weather={weather} />
    </>
  );
};

export default App;
