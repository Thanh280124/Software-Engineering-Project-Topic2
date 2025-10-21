
import React from 'react';
import { LogOut, User } from 'lucide-react';

export const Header = ({ user, onLogout }) => {
  return (
    <header className="flex justify-between items-center px-10 py-5 border-b border-gray-300">
      <div>
        <h1 className='text-2xl font-bold'>Document Chat with AI</h1>
        <h3 className='text-gray-400'>Chat with your documents using AI</h3>
      </div>

      <div className="flex items-center space-x-4">
        {/* User Info */}
        <div className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-full">
          <User className="w-4 h-4 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">
            {user?.username}
          </span>
        </div>

        {/* Logout Button */}
        <button 
          onClick={onLogout}
          className='bg-red-600 text-white text-lg rounded-xl px-5 py-3 hover:bg-red-700 transition flex items-center space-x-2'
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};