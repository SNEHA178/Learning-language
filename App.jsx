import { useState } from "react";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 transition">

        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl w-80"
        >
          <h2 className="text-2xl font-bold mb-4 text-center dark:text-white">
            Signup Form
          </h2>

          <input
            type="text"
            placeholder="Name"
            required
            className="w-full mb-3 p-2 border rounded focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="email"
            placeholder="Email"
            required
            className="w-full mb-3 p-2 border rounded focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="password"
            placeholder="Password"
            required
            className="w-full mb-3 p-2 border rounded focus:ring-2 focus:ring-blue-400"
          />

          <div className="mb-3 dark:text-white">
            <p>Gender:</p>
            <label className="mr-3">
              <input type="radio" name="gender" required /> Male
            </label>
            <label>
              <input type="radio" name="gender" /> Female
            </label>
          </div>

          <div className="mb-3 dark:text-white">
            <label>
              <input type="checkbox" required /> I agree with the terms and conditions
            </label>
          </div>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className="w-full mb-3 bg-gray-300 dark:bg-gray-700 p-2 rounded"
          >
            Toggle Dark Mode
          </button>

          <button className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
            Signup
          </button>
        </form>

        {showModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white p-6 rounded-lg text-center shadow-lg">
              <h2 className="text-lg font-bold mb-4">
                Form Submitted Successfully 
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >
                Close
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}