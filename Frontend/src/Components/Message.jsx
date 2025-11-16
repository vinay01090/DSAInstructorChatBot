import Avatar from "./Avatar";

export default function Message({ message }) {
  return (
    <div
      className={`py-8 ${
        message.from === "bot" ? "bg-gray-900" : "bg-gray-800"
      }`}
    >
      <div className="max-w-3xl mx-auto px-4 flex gap-6">
        <Avatar type={message.from} />
        <div className="flex-1 pt-1">
          <div className="text-gray-100 leading-relaxed">{message.text}</div>
        </div>
      </div>
    </div>
  );
}
