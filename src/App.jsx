import React, { useState } from "react";

const App = () => {
  const [task, setTask] = useState([]);

  const [newTask, setNewTask] = useState("");
  const [editIndex, setEditIndex] = useState(null); // which task is being edited
  const [editText, setEditText] = useState(""); // the new text for editing

  const handleInputChange = (e) => {
    setNewTask(e.target.value);
  };

  const addNewTask = () => {
    if (newTask.trim() === "") return;
    setTask([...task, newTask]);
    setNewTask("");
  };

  const removeTask = (index) => {
    const updatedTask = task.filter((_, task) => task !== index);
    setTask(updatedTask);
  };

  const startEdit = (index, text) => {
    setEditIndex(index);
    setEditText(text);
  };

  const saveEdit = () => {
    const updatedTask = [...task];
    updatedTask[editIndex] = editText;
     setTask(updatedTask);
  setEditIndex(null);
  setEditText("");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white w-full max-w-md sm:p-8 p-6 rounded shadow-md text-center ">
        <h1 className="text-4xl sm:text-3xl md:text-4xl font-bold mb-4">
          TODO-APP
        </h1>
        <div className="flex items-center gap-5">
          <input
            type="text"
            value={newTask}
            onChange={handleInputChange}
            placeholder="Enter a task !"
            className=" flex-1 p-3 border border-gray-300 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            className=" bg-blue-500 text-white p-3 rounded hover:bg-blue-600 transition-colors mb-4"
            onClick={addNewTask}
          >
            Add Task
          </button>
        </div>

        <ul className="list-disc list-inside  text-left">
          {/* <li className="mb-2">Sample Task 1</li>
          <li className="mb-2">Sample Task 2</li>
          <li className="mb-2">Sample Task 3</li> */}
          {task.map((item, index) => {
            return (
              <div
                key={index}
                className="mb-2 flex  items-center shadow-sm p-2 rounded"
              >
                {editIndex === index ? (
                  <>
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="border px-2 py-1 rounded flex-1"
                    />

                    <button className="text-green-500 ml-2" onClick={saveEdit}>
                      Save
                    </button>
                  </>
                ) : (
                  <>
                    <span>{item}</span>
                    <div className="ml-auto flex gap-3">
                      <button
                        className="text-blue-500"
                        onClick={() => startEdit(index, item)}
                      >
                        Edit
                      </button>
                      <button
                        className="text-red-500"
                        onClick={() => removeTask(index)}
                      >
                        Remove
                      </button>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default App;
