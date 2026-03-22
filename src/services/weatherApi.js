import axios from "axios";

const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";
const AIR_URL = "https://air-quality-api.open-meteo.com/v1/air-quality";
const HIST_URL = "https://archive-api.open-meteo.com/v1/archive";

// ✅ CURRENT WEATHER + AIR
export const fetchWeather = async (lat, lon) => {
    const [weatherRes, airRes] = await Promise.all([
        axios.get(WEATHER_URL, {
            params: {
                latitude: lat,
                longitude: lon,
                hourly:
                    "temperature_2m,relative_humidity_2m,precipitation,visibility,windspeed_10m",
                daily:
                    "temperature_2m_max,temperature_2m_min,sunrise,sunset",
                timezone: "auto",
            },
        }),
        axios.get(AIR_URL, {
            params: {
                latitude: lat,
                longitude: lon,
                hourly:
                    "pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide",
            },
        }),
    ]);

    return {
        ...weatherRes.data,
        air: airRes.data,
    };
};

// ✅ HISTORICAL DATA
export const fetchHistorical = async (lat, lon, start, end) => {
    const res = await axios.get(HIST_URL, {
        params: {
            latitude: lat,
            longitude: lon,
            start_date: start,
            end_date: end,
            daily:
                "temperature_2m_max,temperature_2m_min,temperature_2m_mean,precipitation_sum,windspeed_10m_max",
            timezone: "auto",
        },
    });

    return res.data;
};