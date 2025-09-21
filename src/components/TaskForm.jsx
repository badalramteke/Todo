import React, { useEffect, useRef, useState } from "react";

function TaskForm({ addTask }) {
  // let [text, setText] = useState();
  let taskInputRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = taskInputRef.current.value;
    if (!value.trim()) return;
    if (!taskInputRef.current) return;

    addTask(value); // send to parent
    taskInputRef.current.value = ""; // clear input
    taskInputRef.current.focus();
  };

  return (
    <div
      id="add"
      className="relative mt-20 flex flex-col  w-full items-center justify-start px-4  overflow-hidden"
    >
      <form
        className="flex w-full max-w-2xl flex-col gap-4 rounded-2xl bg-gray-300 p-6 shadow-lg"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:flex-wrap">
          <input
            type="text"
            ref={taskInputRef}
            placeholder="Enter your task..."
            className="flex-1 min-w-0 rounded-xl border-b-4 border-gray-300 px-4 py-2 text-gray-700 transition focus:border-blue-500 focus:ring-b-4 focus:ring-blue-500 focus:outline-none bg-gray-200 break-words"
          />

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 px-6 py-2 font-medium text-white shadow-md transition duration-200 hover:bg-blue-700 hover:shadow-lg active:scale-95 sm:w-auto sm:flex-shrink-0"
          >
            Add Task
          </button>
        </div>
      </form>
    </div>
  );
}

export default TaskForm;
