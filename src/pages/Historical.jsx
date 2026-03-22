import { useState } from "react";
import { fetchHistorical } from "../services/weatherApi";
import ChartBox from "../components/ChartBox";
import DatePicker from "../components/DatePicker";

const Historical = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);

    const [start, setStart] = useState("2024-01-01");
    const [end, setEnd] = useState("2024-01-15");

    const loadData = async () => {
        setLoading(true);
        try {
            const res = await fetchHistorical(12.97, 77.59, start, end);

            const formatted = res.daily.time.map((t, i) => ({
                time: t,
                max: res.daily.temperature_2m_max[i],
                min: res.daily.temperature_2m_min[i],
                mean: res.daily.temperature_2m_mean[i],
                rain: res.daily.precipitation_sum[i],
                wind: res.daily.windspeed_10m_max[i],
            }));

            setData(formatted);
        } catch (err) {
            console.log(err);
        }
        setLoading(false);
    };

    return (
        <div className="p-4 space-y-6">
            <h1 className="text-2xl font-bold">Historical Weather</h1>

            <DatePicker start={start} end={end} setStart={setStart} setEnd={setEnd} />

            <button
                onClick={loadData}
                className="bg-green-500 px-4 py-2 rounded hover:bg-green-600"
            >
                {loading ? "Loading..." : "Load Data"}
            </button>

            {data && (
                <div className="space-y-6">
                    <Chart
                        data={data}
                        title="Temperature Trends"
                        lines={[
                            { key: "max", color: "#ff4d4f" },
                            { key: "min", color: "#1890ff" },
                            { key: "mean", color: "#52c41a" },
                        ]}
                    />

                    <Chart
                        data={data}
                        title="Rainfall"
                        lines={[{ key: "rain", color: "#00C49F" }]}
                    />

                    <Chart
                        data={data}
                        title="Wind Speed"
                        lines={[{ key: "wind", color: "#faad14" }]}
                    />
                </div>
            )}
        </div>
    );
};

export default Historical;