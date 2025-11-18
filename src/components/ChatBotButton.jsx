import React, { useState } from "react";
import ChatBot from "./ChatBot";
import "../styles/chatbot.css";

export default function ChatBotButton() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <div className="chatbot-floating-button" onClick={() => setOpen(!open)}>
                💬
            </div>

            {open && (
                <div className="chatbot-popup">
                    <ChatBot />
                </div>
            )}
        </>
    );
}
