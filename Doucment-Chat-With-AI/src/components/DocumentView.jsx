import React from 'react';

export const DocumentView = ({ file }) => {
  return (
    <div className="w-96 p-6 bg-white border-l border-gray-200 flex flex-col items-center">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Document</h2>
      {file ? (
        <div>
          <p className="text-gray-700">{file.name}</p>
        </div>
      ) : (
        <div className="flex flex-col items-center text-gray-500">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-12 h-12 mb-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
            />
          </svg>
          <p>Not Any Uploaded Document</p>
          <p className="text-sm">Upload file to start chat with us!</p>
        </div>
      )}
    </div>
  );
};