import UserProfile from "./UserProfile";
import ConversationList from "./ConversationList";

export default function Sidebar({
  conversations,
  activeConvId,
  onSelectConv,
  onNewChat,
}) {
  return (
    <div className="w-64 bg-black flex flex-col border-r border-gray-700">
      <div className="p-3">
        <button
          onClick={onNewChat}
          className="w-full flex items-center gap-3 px-3 py-3 rounded-lg border border-gray-600 hover:bg-gray-800 transition-colors text-gray-100"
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
              d="M12 4v16m8-8H4"
            />
          </svg>
          <span className="text-sm font-medium">New chat</span>
        </button>
      </div>

      <ConversationList
        conversations={conversations}
        activeConvId={activeConvId}
        onSelectConv={onSelectConv}
      />

      <UserProfile />
    </div>
  );
}
