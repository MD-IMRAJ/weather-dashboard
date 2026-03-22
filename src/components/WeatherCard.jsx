const WeatherCard = ({ title, value }) => {
    return (
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-lg hover:scale-105 transition">
            <h2 className="text-sm text-gray-400">{title}</h2>
            <p className="text-xl font-bold">{value}</p>
        </div>
    );
};

export default WeatherCard;