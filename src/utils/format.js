export const formatHourly = (data, unit) => {
    return data.hourly.time.map((t, i) => ({
        time: t,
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
};