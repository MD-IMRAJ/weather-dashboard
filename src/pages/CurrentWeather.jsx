import { useWeather } from "../hooks/useWeather";
import WeatherCard from "../components/WeatherCard";
import Chart from "../components/ChartBox";
import Loader from "../components/Loader";
import ToggleUnit from "../components/ToggleUnit";
import { useState } from "react";

const CurrentWeather = () => {
    const { data, loading } = useWeather();
    const [unit, setUnit] = useState("C");

    if (loading) return <Loader />;

    // 🔥 Hourly Data Format (FIXED + AIR QUALITY)
    const hourly = data.hourly.time.map((time, i) => ({
        time,
        temp:
            unit === "C"
                ? data.hourly.temperature_2m[i]
                : (data.hourly.temperature_2m[i] * 9) / 5 + 32,
        humidity: data.hourly.relative_humidity_2m[i],
        precipitation: data.hourly.precipitation[i],
        wind: data.hourly.windspeed_10m[i],
        visibility: data.hourly.visibility[i],
        pm10: data.air.hourly.pm10[i],
        pm2_5: data.air.hourly.pm2_5[i],
    }));

    return (
        <div className="p-4 space-y-6">

            {/* 🔄 Toggle */}
            <ToggleUnit unit={unit} setUnit={setUnit} />

            {/* 📊 WEATHER CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <WeatherCard
                    title="Max Temp"
                    value={`${data.daily.temperature_2m_max[0]} °${unit}`}
                />
                <WeatherCard
                    title="Min Temp"
                    value={`${data.daily.temperature_2m_min[0]} °${unit}`}
                />
                <WeatherCard title="Sunrise" value={data.daily.sunrise[0]} />
                <WeatherCard title="Sunset" value={data.daily.sunset[0]} />

                {/* 🌫 AIR QUALITY */}
                <WeatherCard title="PM10" value={`${data.air.hourly.pm10[0]} µg/m³`} />
                <WeatherCard title="PM2.5" value={`${data.air.hourly.pm2_5[0]} µg/m³`} />
                <WeatherCard title="CO" value={data.air.hourly.carbon_monoxide[0]} />
                <WeatherCard title="NO2" value={data.air.hourly.nitrogen_dioxide[0]} />
                <WeatherCard title="SO2" value={data.air.hourly.sulphur_dioxide[0]} />
            </div>

            {/* 📈 CHARTS */}
            <Chart
                data={hourly}
                title="Temperature"
                lines={[{ key: "temp", color: "#8884d8" }]}
            />

            <Chart
                data={hourly}
                title="Humidity"
                lines={[{ key: "humidity", color: "#82ca9d" }]}
            />

            <Chart
                data={hourly}
                title="Precipitation"
                lines={[{ key: "precipitation", color: "#00C49F" }]}
            />

            <Chart
                data={hourly}
                title="Wind Speed"
                lines={[{ key: "wind", color: "#ff7300" }]}
            />

            {/* 🔥 COMBINED GRAPH */}
            <Chart
                data={hourly}
                title="PM10 vs PM2.5"
                lines={[
                    { key: "pm10", color: "#ff4d4f" },
                    { key: "pm2_5", color: "#1890ff" },
                ]}
            />

        </div>
    );
};

export default CurrentWeather;