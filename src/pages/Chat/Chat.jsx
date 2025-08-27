import { useState } from "react";

const Chat = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);``

  const handleClick = () => {
    if (message.trim() !== "") {
      setMessages([...messages, message]);
      setMessage("");
    }
  };

  return (
    <div className="bg-blue-100 min-h-screen w-full sm:w-[90%] md:w-[70%] mx-auto snap-y relative">
      {/* لیست پیام‌ها */}
      <div className="p-4 overflow-y-auto max-h-[80vh]">
        {messages.map((text, index) => (
          <div
            key={index}
            className="bg-white p-2 my-2 rounded-lg shadow max-w-[80%] sm:max-w-[70%] md:max-w-[50%] break-words"
          >
            {text}
          </div>
        ))}
      </div>

      
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-[600px] md:max-w-[500px] lg:max-w-[700px] xl:max-w-[850px] flex gap-2 px-2">
        <input
          className="flex-1 h-[50px] rounded-lg px-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          type="text"
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleClick()}
        />
        <button
          className="w-[60px] sm:w-[70px] md:w-[80px] h-[50px] rounded-lg bg-white border border-gray-300 hover:bg-gray-100 transition"
          onClick={handleClick}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;