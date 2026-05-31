
export const getCurrentWeather = async (city) => {
    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_API_KEY}`
    );

    if (!response.ok) {
        throw new Error("Şəhər tapılmadı");
    }

    return response.json();
};

export const getForecast = async (city) => {
    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${import.meta.env.VITE_API_KEY}`
    );

    if (!response.ok) {
        throw new Error("Forecast tapılmadı");
    }

    return response.json();
};