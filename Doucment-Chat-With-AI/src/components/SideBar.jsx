import React, { useState } from 'react'

export const SideBar = ({ file, setFile }) => {
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0])
    }
  }

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const handleDelete = () => {
    setFile(null)
  }

  return (
    <nav className="w-96 h-screen bg-white border-r-8 border-gray-300 p-5 flex flex-col justify-start gap-4">
      <h1 className="text-2xl font-bold text-gray-800">Document Chat AI</h1>
      <h2 className="text-sm text-gray-600">Upload and chat with your documents</h2>

      {/* Upload Area */}
      <form
        onDragEnter={handleDrag}
        onSubmit={(e) => e.preventDefault()}
        className="relative w-full"
      >
        <label
          htmlFor="file-upload"
          className={`flex flex-col items-center justify-center w-full h-60 border-2 border-dashed rounded-2xl cursor-pointer transition ${
            dragActive
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-300 bg-gray-50 hover:bg-gray-100'
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-10 h-10 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 0115.9 6h.1a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          <p className="text-gray-600 font-medium mt-2 text-[20px] mb-2">
            Drag & drop your file here or 
          </p>
          <p className="text-blue-600 font-bold mb-2">Choose your file to upload</p>
          <p className='text-[20px] text-center'>Support for PDF, DOCX, TXT (max 10MB)</p>
        </label>

        <input
          id="file-upload"
          type="file"
          className="hidden"
          onChange={handleChange}
        />

        {dragActive && (
          <div
            className="absolute inset-0"
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          ></div>
        )}
      </form>

      <div className='w-full flex items-center justify-between mt-4'>
        <p className='text-black font-bold'>My Documents</p>
        <button className='text-blue-600'>Refresh</button>
        
      </div>
     
      <p className="text-sm text-gray-700">
        {file ? 
          <div className='w-full flex items-center justify-between bg-white h-18 p-2 rounded-md border border-gray-300'>
            <div>
              <p className='text-black font-bold'>{file.name}</p>
              <p className='text-gray-600 text-xs mt-2'> {file.type || 'Unknown'} - <span className='bg-yellow-300 text-[15px]'>Uploaded</span></p>
            </div>
            <button className='text-red-500' onClick={handleDelete}>Delete</button>
          </div>
          : 'No documents yet'}
      </p>
    </nav>
  )
}