import { useState } from "react";

function SignUpForm() {
  // creating one object for all inputs 
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // handle typing 
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // handle form submit
  const handleSubmit = (event) => {
    event.preventDefault();
    alert(`Name: ${formData.name}\nEmail: ${formData.email}`);
  };

  
  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-100 text-black p-6 rounded-md w-80 mx-auto mt-10 flex flex-col gap-4"
    >
      <h2 className="text-center text-2xl font-bold text-blue-500">
        SignUp Form
      </h2>

      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Enter your name"
        className="border p-2 rounded"
      />

      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Enter your email"
        className="border p-2 rounded"
      />

      <input
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Enter your password"
        className="border p-2 rounded"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Register
      </button>
    </form>
  );
}

export default SignUpForm;
