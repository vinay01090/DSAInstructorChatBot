import InputBar from "./InputBar";
import MessagesWindow from "./MessageWindow";

export default function ChatArea({ messages, input, onInputChange, onSend }) {
  return (
    <div className="flex flex-col flex-1">
      <div className="flex-1 overflow-y-auto">
        <MessagesWindow messages={messages} />
      </div>
      <InputBar input={input} onInputChange={onInputChange} onSend={onSend} />
    </div>
  );
}
