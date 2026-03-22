const ToggleUnit = ({ unit, setUnit }) => {
    return (
        <button
            className="bg-blue-500 px-4 py-2 rounded"
            onClick={() => setUnit(unit === "C" ? "F" : "C")}
        >
            {unit === "C" ? "Switch to °F" : "Switch to °C"}
        </button>
    );
};

export default ToggleUnit;