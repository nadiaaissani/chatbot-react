import React, { useState } from "react";
import "../styles/chatbot.css";

export default function ChatBot() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");

    const replies = [
        "Bonjour 👋 ! Comment puis-je vous aider ?",
        "Nous avons plein de nouveaux produits, allez jeter un coup d'œil !",
        "La livraison est rapide et suivie 📦",
        "Je suis là si tu as d'autres questions 😉"
    ];

    const fakeReply = () => {
        return replies[Math.floor(Math.random() * replies.length)];
    };

    const sendMessage = () => {
        if (!input.trim()) return;

        setMessages((prev) => [...prev, { sender: "user", text: input }]);

        const userInput = input;
        setInput("");

        setTimeout(() => {
            setMessages((prev) => [...prev, { sender: "bot", text: fakeReply() }]);
        }, 700);
    };

    return (
        <div className="chatbot-container">
            <div className="chatbot-header">Assistant Boutique</div>

            <div className="chatbot-messages">
                {messages.map((m, idx) => (
                    <div key={idx} className={`message ${m.sender}`}>
                        {m.text}
                    </div>
                ))}
            </div>

            <div className="chatbot-input">
                <input
                    type="text"
                    placeholder="Tapez votre message..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                />
                <button onClick={sendMessage}>Envoyer</button>
            </div>
        </div>
    );
}
