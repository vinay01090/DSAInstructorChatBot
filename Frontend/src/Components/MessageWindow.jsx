import WelcomeScreen from "./WelcomeScreen";
import Message from "./Message";

export default function MessagesWindow({ messages }) {
  if (messages.length === 1) {
    return <WelcomeScreen />;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {messages.map((msg, i) => (
        <Message key={i} message={msg} />
      ))}
    </div>
  );
}
