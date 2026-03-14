import React from "react";
import { useState } from "react";

const App = () => {
  const [title , setTitle] = useState("")

  
  const submitHandler = (e) =>{
    e.preventDefault()
    console.log(title)
  }

  
  return (
    <div className="min-h-screen bg-black text-white p-6">

      {/* Main Container */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Left Section */}
        <div>
          <h1 className="text-4xl font-bold mb-6">Add Notes</h1>

          <input
            type="text"
            placeholder="Enter Notes Heading"
            className="w-full p-4 mb-4 bg-black border-2 border-gray-400 rounded-lg outline-none"
            value={title}
            onChange={(e) =>{
              setTitle(e.target.value)
            }}
          />

          <textarea
            placeholder="Write Details"
            rows="6"
            className="w-full p-4 mb-6 bg-black border-2 border-gray-400 rounded-lg outline-none"
          ></textarea>

          <button className="w-full bg-gray-200 text-black py-3 rounded-lg font-semibold hover:bg-gray-300 transition">
            Add Note
          </button>
        </div>

        {/* Right Section */}
        <div className="border-l border-gray-500 pl-8">

          <h1 className="text-4xl font-bold mb-6">Recent Notes</h1>

          <div className="grid flex-wrap gap-6">

            <div className="bg-gray-200 h-52 w-40 rounded-xl"></div>

            <div className="bg-gray-200 h-52 w-40 rounded-xl"></div>

            <div className="bg-gray-200 h-52 w-40 rounded-xl"></div>

            <div className="bg-gray-200 h-52 w-40 rounded-xl"></div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default App;