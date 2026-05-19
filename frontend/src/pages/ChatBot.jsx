import React, { useState } from "react";

const ChatBot = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");

    const handleSend = () => {

        if (!input) return;

        const userMsg = { sender: "user", text: input };
        let botReply = "Sorry, I didn't understand.";

        if (input.toLowerCase().includes("hello")) {
            botReply = "Hi! How can I help you?";
        } else if (input.toLowerCase().includes("order")) {
            botReply = "You can track your order in 'My Orders'.";
        }

        const botMsg = { sender: "bot", text: botReply };

        setMessages([...messages, userMsg, botMsg]);
        setInput("");
    };

    return (
        <div className="fixed bottom-5 right-5 w-80 bg-white shadow-xl rounded-xl p-4">
            <div className="h-60 overflow-y-auto mb-2">
                <p className="bg-gray-200 inline-block px-3 py-1 rounded-lg m-1">
                     <section>Hi, Welcome the ClotheBz</section>
                </p>

                {messages.map((msg, i) => (
                    <div key={i} className={msg.sender === "user" ? "text-right" : "text-left"}>
                        <p className="bg-gray-200 inline-block px-3 py-1 rounded-lg m-1">
                            {msg.text}
                        </p>
                    </div>
                ))}
            </div>

            <div className="flex">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="border p-2 flex-1 rounded-l-lg"
                />
                <button onClick={handleSend} className="bg-blue-600 text-white px-4 rounded-r-lg">
                    Send
                </button>
            </div>
        </div>
    );
};

export default ChatBot;