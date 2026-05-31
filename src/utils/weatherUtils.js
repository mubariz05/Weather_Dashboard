export const getWeatherIconUrl = (iconCode, size = 2) =>
    `https://openweathermap.org/img/wn/${iconCode}@${size}x.png`;

export const formatTemp = (temp) => `${Math.round(temp)}°C`;

export const formatWindSpeed = (speed) => `${(speed * 3.6).toFixed(1)} km/h`;

export const getWindDirection = (deg) => {
    const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    return dirs[Math.round(deg / 45) % 8];
};


export const formatVisibility = (metres) =>
    metres >= 1000
        ? `${(metres / 1000).toFixed(1)} km`
        : `${metres} m`;

export const formatPressure = (hPa) => `${hPa} hPa`;

export const formatSunTime = (unixUtc, timezoneOffsetSeconds) => {
    const localMs = (unixUtc + timezoneOffsetSeconds) * 1000;
    const d = new Date(localMs);
    const h = String(d.getUTCHours()).padStart(2, "0");
    const m = String(d.getUTCMinutes()).padStart(2, "0");
    return `${h}:${m}`;
};

export const groupForecastByDay = (list) => {
    const today = new Date().toDateString();
    const map = {};

    list.forEach((item) => {
        const d = new Date(item.dt * 1000);
        const key = d.toDateString();
        if (key === today) return;

        if (!map[key]) {
            map[key] = {
                date: d,
                day: d.toLocaleDateString("az-AZ", { weekday: "short" }),
                icon: item.weather[0].icon,
                description: item.weather[0].description,
                temps: [],
            };
        }
        map[key].temps.push(item.main.temp);
        if (d.getUTCHours() === 12) {
            map[key].icon = item.weather[0].icon;
            map[key].description = item.weather[0].description;
        }
    });

    return Object.values(map)
        .map((entry) => ({
            ...entry,
            min: Math.round(Math.min(...entry.temps)),
            max: Math.round(Math.max(...entry.temps)),
        }));
};

export const getRainChanceSlots = (list) =>
    list.slice(0, 8).map((item) => ({
        time: new Date(item.dt * 1000).toLocaleTimeString("az-AZ", {
            hour: "2-digit",
            minute: "2-digit",
        }),
        pop: Math.round((item.pop ?? 0) * 100),
    }));

export const calcDewPoint = (tempC, humidity) => {
    const alpha = (17.27 * tempC) / (237.7 + tempC) + Math.log(humidity / 100);
    return parseFloat(((237.7 * alpha) / (17.27 - alpha)).toFixed(1));
};

export const capitalise = (str) =>
    str ? str.charAt(0).toUpperCase() + str.slice(1) : "";