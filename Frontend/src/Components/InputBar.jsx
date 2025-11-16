export default function InputBar({ input, onInputChange, onSend }) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      onSend();
    }
  };

  return (
    <div className="p-4 bg-gray-900">
      <div className="max-w-3xl mx-auto">
        <div className="relative flex items-center bg-gray-800 rounded-3xl shadow-lg border border-gray-700">
          <input
            type="text"
            className="flex-1 bg-transparent outline-none text-gray-100 placeholder-gray-400 px-6 py-4 text-base"
            placeholder="Message DSA Instructor"
            value={input}
            onChange={(e) => onInputChange(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            onClick={onSend}
            disabled={!input.trim()}
            className={`mr-3 p-2 rounded-lg transition-colors ${
              input.trim()
                ? "bg-blue-600 text-white hover:bg-blue-500"
                : "bg-gray-700 text-gray-500"
            }`}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 10l7-7m0 0l7 7m-7-7v18"
              />
            </svg>
          </button>
        </div>
        <p className="text-center text-xs text-gray-500 mt-3">
          DSA Instructor can make mistakes. Check important info.
        </p>
      </div>
    </div>
  );
}
