import { useState, useEffect } from "react";
import {
    getCurrentWeather,
    getForecast,
} from "../services/weatherApi";

export const useWeather = (defaultCity = "Baku") => {
    const [city, setCity] = useState(defaultCity);
    const [currentWeather, setCurrentWeather] = useState(null);
    const [forecast, setForecast] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const fetchWeather = async (searchCity) => {
        try {
            setLoading(true);
            setError("");
            const current = await getCurrentWeather(searchCity);
            const forecastData = await getForecast(searchCity);
            setCurrentWeather(current);
            setForecast(forecastData.list);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchWeather(city);
    }, [city]);

    return {
        currentWeather,
        forecast,
        loading,
        error,
        fetchWeather,
        city,
        setCity,
    };
};