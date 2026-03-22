import { useEffect, useState } from "react";
import { fetchWeather } from "../services/weatherApi";

export const useWeather = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        navigator.geolocation.getCurrentPosition(async (pos) => {
            const { latitude, longitude } = pos.coords;
            const res = await fetchWeather(latitude, longitude);
            setData(res);
            setLoading(false);
        });
    }, []);

    return { data, loading };
};