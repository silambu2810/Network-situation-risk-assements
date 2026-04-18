import React, { useState } from "react";
import axios from "axios";

function ChatWidget() {

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input) return;

    const userMsg = { role: "user", text: input };
    setMessages([...messages, userMsg]);

    setInput("");

    try {
      const res = await axios.post("http://127.0.0.1:5000/api/chatbot", {
        message: input
      });

      const botMsg = { role: "bot", text: res.data.reply };

      setMessages((prev) => [...prev, botMsg]);

    } catch {
      setMessages((prev) => [...prev, { role: "bot", text: "Error" }]);
    }
  };

  return (
    <>
      {/* FLOAT BUTTON */}
      <div className="chat-toggle" onClick={() => setOpen(!open)}>
        💬
      </div>

      {/* CHAT BOX */}
      {open && (
        <div className="chat-box">

          <div className="chat-header">
            🤖 AI Security Assistant
          </div>

          <div className="chat-body">
            {messages.map((m, i) => (
              <div key={i} className={m.role}>
                {m.text}
              </div>
            ))}
          </div>

          <div className="chat-input">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything..."
            />
            <button onClick={sendMessage}>➤</button>
          </div>

        </div>
      )}
    </>
  );
}

export default ChatWidget;