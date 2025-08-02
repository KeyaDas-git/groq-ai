'use client';

import { useState } from "react";
import axios from "axios";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: "user", text: input }];
    setMessages(newMessages);
    setInput("");

    try {
      const res = await axios.post("http://localhost:5001/chat", { message: input });
      setMessages([...newMessages, { role: "ai", text: res.data.reply }]);
    } catch (err) {
      setMessages([...newMessages, { role: "ai", text: "❌ Error talking to AI." }]);
    }
  };

  return (
    <div className="chat-container flex flex-col">
      <h2 className="chat-title">🧠 GROQ Chatbot</h2>
      <div className="chat-box">
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.role}`}>
            {m.role === "user" ? "You: " : "AI: "}
            {m.text}
          </div>
        ))}
      </div>
      <div className="input-box">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type a message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}
