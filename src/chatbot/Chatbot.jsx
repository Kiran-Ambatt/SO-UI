import React, { useState } from "react";
import { FaRobot, FaTimes } from "react-icons/fa";
import "./Chatbot.css";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Chatbot Icon */}
      <button
        className="chatbot-icon"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open chatbot"
      >
        {isOpen ? <FaTimes /> : <FaRobot />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div>
              <h3>Sahyadri Ai Assistant</h3>
              <span>How can I help you?</span>
            </div>

            <button onClick={() => setIsOpen(false)}>
              <FaTimes />
            </button>
          </div>

          <div className="chatbot-body">
            <p>Hello! 👋</p>
            <p>
              Welcome to Sahyadri Origin Ai Chatbot. Ask me anything about our
              products!
            </p>
          </div>

          <div className="chatbot-input">
            <input type="text" placeholder="Ask something..." />
            <button>Send</button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
