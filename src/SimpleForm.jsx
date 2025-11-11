import { useState } from "react";

function SimpleForm() {
  const [name, setName] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Hello, " + name + " 👋");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white text-gray-800">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-2xl shadow-xl flex flex-col items-center gap-5 w-96 border border-gray-200"
      >
        
        <h1 className="text-3xl font-bold text-blue-500 mb-2">
          React Form Example
        </h1>

        
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          className="w-full p-3 rounded-md border border-gray-300 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-md transition duration-200"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default SimpleForm;
