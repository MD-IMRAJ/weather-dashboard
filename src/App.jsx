import { useState } from "react";
import CurrentWeather from "./pages/CurrentWeather";
import Historical from "./pages/Historical";

const App = () => {
  const [page, setPage] = useState("current");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">

      {/* 🔝 NAVBAR */}
      <div className="flex justify-center gap-4 p-4 border-b border-white/10 backdrop-blur-md bg-white/5">

        <button
          onClick={() => setPage("current")}
          className={`px-5 py-2 rounded-xl transition ${
            page === "current"
              ? "bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg"
              : "bg-white/10 hover:bg-white/20"
          }`}
        >
          Current Weather
        </button>

        <button
          onClick={() => setPage("historical")}
          className={`px-5 py-2 rounded-xl transition ${
            page === "historical"
              ? "bg-gradient-to-r from-green-500 to-emerald-500 shadow-lg"
              : "bg-white/10 hover:bg-white/20"
          }`}
        >
          Historical Data
        </button>

      </div>

      {/* 📄 PAGE CONTENT */}
      <div className="max-w-7xl mx-auto">
        {page === "current" ? <CurrentWeather /> : <Historical />}
      </div>

    </div>
  );
};

export default App;