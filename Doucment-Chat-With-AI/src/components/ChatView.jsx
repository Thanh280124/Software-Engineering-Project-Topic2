import React, { useState } from 'react';
import { FaRocketchat } from "react-icons/fa";
export const ChatView = () => {
  const [message, setMessage] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (message.trim()) {
      console.log('Message sent:', message); 
      setMessage('');
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-6 bg-gray-50">
      <div className="flex items-center justify-center flex-grow">
        <div className="flex items-center justify-center flex-col border border-gray-300 rounded-lg bg-gradient-to-r from-indigo-100 to-purple-100 w-[500px] h-32 mx-auto p-5">
        <FaRocketchat className="w-10 h-10 text-indigo-600 mb-2" />
          <h1 className="font-bold text-2xl text-gray-800">Welcome to your chat session!</h1>
          <p className="text-gray-500 text-lg text-center mt-1">Start a conversation by asking questions about your documents.</p>
        </div>
      </div>
      <form onSubmit={handleSend} className="mt-4 flex gap-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 p-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Send
        </button>
      </form>
    </div>
  );
};