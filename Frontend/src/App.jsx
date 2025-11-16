import { useState } from "react";
import Sidebar from "./Components/SideBar";
import ChatArea from "./Components/ChatArea";

function App() {
  const [conversations, setConversations] = useState([
    {
      id: 1,
      title: "DSA Basics",
      messages: [{ from: "bot", text: "Hello! How can I help you today?" }],
    },
  ]);
  const [activeConvId, setActiveConvId] = useState(1);
  const [input, setInput] = useState("");

  const activeConv = conversations.find((c) => c.id === activeConvId);
  const messages = activeConv?.messages || [];

  const sendMessage = async () => {
    if (!input.trim()) return;
  
    const userMessage = { from: "user", text: input };
  
    // show user message immediately
    setConversations(prev =>
      prev.map(c =>
        c.id === activeConvId
          ? { ...c, messages: [...c.messages, userMessage] }
          : c
      )
    );
  
    setInput("");
  
    const botMessage = { from: "bot", text: "" };
  
    // Add empty bot message so UI can update as stream arrives
    setConversations(prev =>
      prev.map(c =>
        c.id === activeConvId
          ? { ...c, messages: [...c.messages, botMessage] }
          : c
      )
    );
  
    try {
      const res = await fetch(`http://localhost:8080/ai/${input}`);
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
  
      let fullText = "";
  
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
  
        const chunk = decoder.decode(value);
  
        fullText += chunk;
  
        setConversations(prev =>
          prev.map(c =>
            c.id === activeConvId
              ? {
                  ...c,
                  messages: [
                    ...c.messages.slice(0, -1),
                    { from: "bot", text: fullText },
                  ],
                }
              : c
          )
        );
      }
    } catch (err) {
      console.error(err);
    }
  };
// const sendMessage = async () => {
//     if (!input.trim()) return;
  
//     const userMessage = { from: "user", text: input };
  
//     // Show user's message
//     setConversations(prev =>
//       prev.map(c =>
//         c.id === activeConvId
//           ? { ...c, messages: [...c.messages, userMessage] }
//           : c
//       )
//     );
  
//     const controller = new AbortController();
//     const signal = controller.signal;
  
//     // Temporary bot message (for streaming updates)
//     let botText = "";
//     const botMessage = { from: "bot", text: "" };
  
//     setConversations(prev =>
//       prev.map(c =>
//         c.id === activeConvId
//           ? { ...c, messages: [...c.messages, botMessage] }
//           : c
//       )
//     );
  
//     try {
//       const res = await fetch("http://localhost:11434/api/generate", {
//         method: "POST",
//         body: JSON.stringify({
//           model: "gemma2:2b",
//           prompt: input,
//           stream: true,
//         }),
//         headers: {
//           "Content-Type": "application/json",
//         },
//         signal,
//       });
  
//       const reader = res.body.getReader();
//       const decoder = new TextDecoder();
  
//       while (true) {
//         const { value, done } = await reader.read();
//         if (done) break;
  
//         const chunk = decoder.decode(value);
  
//         // Ollama streams JSON lines (NDJSON)
//         const lines = chunk.split("\n").filter((l) => l.trim() !== "");
  
//         for (const line of lines) {
//           const json = JSON.parse(line);
//           if (json.response) {
//             botText += json.response;
  
//             // update UI with streaming text
//             setConversations(prev =>
//               prev.map(c =>
//                 c.id === activeConvId
//                   ? {
//                       ...c,
//                       messages: c.messages.map(m =>
//                         m === botMessage ? { ...m, text: botText } : m
//                       ),
//                     }
//                   : c
//               )
//             );
//           }
//         }
//       }
//     } catch (err) {
//       console.error("Streaming error:", err);
//     }
  
//     setInput("");
//   };
  
//   const sendMessage = async () => {
//     if (!input.trim()) return;

//     const userMessage = {
//       from: "user",
//       text: input,
//     };

//     // show user message immediately
//     setConversations((prev) =>
//       prev.map((c) =>
//         c.id === activeConvId
//           ? { ...c, messages: [...c.messages, userMessage] }
//           : c
//       )
//     );

//     setInput("");

//     let botRes = "Server error";

//     try {
//       const res = await fetch(`http://localhost:8080/ai/${input}`, {
//         method: "GET",
//         stream: true,
//       });
//       botRes = await res.text();
//     } catch (err) {
//       console.log("Fetch failed:", err);
//     }

//     const botMessage = { from: "bot", text: botRes };

//     // append bot message
//     setConversations((prev) =>
//       prev.map((c) =>
//         c.id === activeConvId
//           ? { ...c, messages: [...c.messages, botMessage] }
//           : c
//       )
//     );
//   };

  const createNewChat = () => {
    const newId = Math.max(...conversations.map((c) => c.id)) + 1;
    const newConv = {
      id: newId,
      title: "New conversation",
      messages: [{ from: "bot", text: "Hello! How can I help you today?" }],
    };
    setConversations([...conversations, newConv]);
    setActiveConvId(newId);
  };

  return (
    <div className="flex w-screen h-screen overflow-hidden bg-gray-900 text-gray-100">
      <Sidebar
        conversations={conversations}
        activeConvId={activeConvId}
        onSelectConv={setActiveConvId}
        onNewChat={createNewChat}
      />
      <ChatArea
        messages={messages}
        input={input}
        onInputChange={setInput}
        onSend={sendMessage}
      />
    </div>
  );
}

export default App;
