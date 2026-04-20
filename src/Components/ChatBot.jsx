import React, { useState, useRef, useEffect } from "react";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello 👋 How can I help you?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");

  const messageEndRef = useRef(null);

  // 🔊 Sound reference
  const notificationSound = useRef(
    new Audio("/sound/notification.wav")
  );

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  // Auto scroll
  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (input.trim() === "") return;

    const userMessage = { text: input, sender: "user" };

    const botReply = {
      text: getBotReply(input),
      sender: "bot"
    };

    setMessages((prev) => [...prev, userMessage, botReply]);

    // 🔊 Play sound when bot replies
    setTimeout(() => {
      notificationSound.current.play().catch(() => {});
    }, 200);

    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  const getBotReply = (msg) => {
    msg = msg.toLowerCase();

    if (
      msg.includes("hi") ||
      msg.includes("hello") ||
      msg.includes("hey") ||
      msg.includes("good morning") ||
      msg.includes("good evening")
    )
      return "Hello 👋 How can I assist you with stocks today?";

    if (msg.includes("stock"))
      return "You can check live stock prices in the Dashboard section.";

    if (msg.includes("ipo"))
      return "You can view upcoming IPOs in the IPO section.";

    if (msg.includes("mutual"))
      return "Mutual fund investments are available in the Mutual Fund page.";

    if (msg.includes("help"))
      return "I can help you with Stocks, IPOs, and Mutual Funds.";

    if (msg.includes("thank"))
      return "You're welcome 😊 Happy investing!";

    return "Sorry, I didn't understand that. Please ask about Stocks, IPO, or Mutual Funds.";
  };

  return (
    <>
      {/* Chat Icon */}
      <div
        onClick={toggleChat}
        className="fixed bottom-5 right-5 bg-indigo-600 text-white w-14 h-14 flex items-center justify-center rounded-full shadow-lg cursor-pointer hover:bg-indigo-700 text-xl"
      >
        💬
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-5 w-[90%] sm:w-80 md:w-96 bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden">

          {/* Header */}
          <div className="bg-indigo-600 text-white p-3 flex justify-between items-center">
            <span className="font-semibold text-sm sm:text-base">
              Stock Market Chatbot
            </span>

            <span
              onClick={toggleChat}
              className="cursor-pointer text-lg"
            >
              ✖
            </span>
          </div>

          {/* Messages */}
          <div className="h-64 sm:h-72 overflow-y-auto p-3 space-y-2 bg-gray-50">

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <span
                  className={`px-3 py-2 rounded-xl text-sm max-w-[75%] ${
                    msg.sender === "user"
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-200 text-gray-800"
                  }`}
                >
                  {msg.text}
                </span>
              </div>
            ))}

            <div ref={messageEndRef}></div>
          </div>

          {/* Input */}
          <div className="flex gap-2 p-3 border-t">

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about stocks, IPO..."
              className="flex-1 px-3 py-2 border rounded-xl outline-none text-sm"
            />

            <button
              onClick={handleSend}
              className="px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 text-sm"
            >
              Send
            </button>

          </div>

        </div>
      )}
    </>
  );
};

export default ChatBot;