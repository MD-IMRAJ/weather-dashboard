const DatePicker = ({ start, end, setStart, setEnd }) => {
    return (
        <div className="flex flex-col sm:flex-row gap-3 items-center">

            <div className="flex flex-col">
                <label className="text-sm text-gray-400 mb-1">Start Date</label>
                <input
                    type="date"
                    value={start}
                    onChange={(e) => setStart(e.target.value)}
                    className="px-3 py-2 rounded-lg bg-white text-black outline-none"
                />
            </div>

            <div className="flex flex-col">
                <label className="text-sm text-gray-400 mb-1">End Date</label>
                <input
                    type="date"
                    value={end}
                    onChange={(e) => setEnd(e.target.value)}
                    className="px-3 py-2 rounded-lg bg-white text-black outline-none"
                />
            </div>

        </div>
    );
};

export default DatePicker;