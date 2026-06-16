import React, { useState } from "react";

const App = () => {
  const [title, setTitel] = useState("");
  const [Details, setDetails] = useState("");
  const [task, setTask] = useState([]);
  const [darkMode, setDarkMode] = useState(true);

  const sumbitHandler = (e) => {
    e.preventDefault();

    if (title.trim() === "" || Details.trim() === "") {
      alert("Please fill both Title and Details");
      return;
    }

    setTask([...task, { title, Details }]);

    setTitel("");
    setDetails("");
  };

  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  };

  return (
    <div
      className={`h-screen lg:flex transition-all duration-300 ${
        darkMode ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      {/* Left Side */}
      <form
        onSubmit={sumbitHandler}
        className="flex items-start lg:w-1/2 p-10 gap-4 flex-col relative"
      >
        <div className="w-full flex justify-between items-center">
          <h1 className="text-3xl font-bold">Add Notes</h1>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className={`px-4 py-2 rounded font-medium ${
              darkMode
                ? "bg-white text-black"
                : "bg-black text-white border"
            }`}
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>

        <input
          type="text"
          placeholder="Enter Notes Heading"
          className={`px-5 py-2 w-full font-medium border-2 outline-none rounded ${
            darkMode
              ? "bg-zinc-900 border-zinc-700 text-white"
              : "bg-white border-zinc-300 text-black"
          }`}
          value={title}
          onChange={(e) => setTitel(e.target.value)}
        />

        <textarea
          className={`px-5 py-2 w-full h-32 border-2 outline-none rounded font-medium resize-none ${
            darkMode
              ? "bg-zinc-900 border-zinc-700 text-white"
              : "bg-white border-zinc-300 text-black"
          }`}
          placeholder="Write Details"
          value={Details}
          onChange={(e) => setDetails(e.target.value)}
        />

        <button
          className={`w-full active:scale-95 px-5 py-2 rounded font-medium ${
            darkMode
              ? "bg-white text-black"
              : "bg-black text-white"
          }`}
        >
          Add Note
        </button>
      </form>

      {/* Right Side */}
      <div
        className={`lg:w-1/2 gap-5 p-10 ${
          darkMode
            ? "lg:border-l border-zinc-700"
            : "lg:border-l border-zinc-300"
        }`}
      >
        <h1 className="text-3xl font-bold">Recent Notes</h1>

        <div className="flex flex-wrap gap-5 overflow-auto h-[90%] mt-5">
          {task.length === 0 ? (
            <h2 className="text-xl opacity-60">
              No notes available
            </h2>
          ) : (
            task.map((elem, idx) => (
              <div
                key={idx}
                className={`flex justify-between items-start flex-col relative h-60 w-56 rounded-2xl p-4 shadow-lg ${
                  darkMode
                    ? "bg-zinc-800 text-white"
                    : "bg-gray-100 text-black"
                }`}
              >
                <div>
                  <h3 className="text-xl leading-tight font-bold">
                    {elem.title}
                  </h3>

                  <p className="mt-5 leading-tight font-medium">
                    {elem.Details}
                  </p>
                </div>

                <button
                  onClick={() => deleteNote(idx)}
                  className="w-full cursor-pointer active:scale-95 bg-red-600 text-white py-2 rounded"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default App;