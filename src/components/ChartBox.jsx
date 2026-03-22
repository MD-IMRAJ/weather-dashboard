import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    Brush,
} from "recharts";

const ChartBox = ({ data, dataKey, title }) => {
    return (
        <div className="bg-slate-800 p-4 rounded-xl">
            <h2 className="mb-2">{title}</h2>
            <ResponsiveContainer width="100%" height={250}>
                <LineChart data={data}>
                    <XAxis dataKey="time" hide />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey={dataKey} />
                    <Brush dataKey="time" height={20} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default ChartBox;