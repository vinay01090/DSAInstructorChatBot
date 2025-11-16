export default function ConversationList({ conversations, activeConvId, onSelectConv }) {
    return (
      <div className="flex-1 overflow-y-auto px-2">
        {conversations.map(conv => (
          <button
            key={conv.id}
            onClick={() => onSelectConv(conv.id)}
            className={`w-full text-left px-3 py-3 rounded-lg mb-1 text-sm transition-colors text-gray-200 ${
              activeConvId === conv.id ? "bg-gray-800" : "hover:bg-gray-800"
            }`}
          >
            <div className="flex items-center gap-3">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
              <span className="truncate">{conv.title}</span>
            </div>
          </button>
        ))}
      </div>
    );
  }