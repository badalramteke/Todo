import { useCallback, useEffect, useMemo, useState } from "react";
import "./App.css";
import TaskForm from "./components/TaskForm";
import TaskItem from "./components/TaskItem";
import { readTodos, writeTodos, generateId } from "./lib/storage";

function App() {
  const [tasks, setTasks] = useState(() => readTodos());

  // Persist tasks whenever they change
  useEffect(() => {
    writeTodos(tasks);
  }, [tasks]);

  const addTask = useCallback((task) => {
    const newTask = {
      id: generateId(),
      text: task,
      starred: false,
      theme: "",
      completed: false,
    };
    setTasks((prev) => [...prev, newTask]);
  }, []);




  const handleDelete = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toggleStar = useCallback((id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, starred: !t.starred } : t)));
  }, []);

  const setTheme = useCallback((id, theme) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, theme } : t)));
  }, []);

  const toggleComplete = useCallback((id, value) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: value ?? !t.completed } : t)));
  }, []);

  // Debug tip: if you want to inspect tasks, prefer using React DevTools
  

  return (
    <>
      <div className="min-h-screen w-screen flex overflow-hidden flex-col justify-start items-center gap-6  bg-gradient-to-tr from-black via-indigo-950 to-purple-900 overflow-x-hidden">
        <TaskForm addTask={addTask} />
        {tasks.length > 0 && (
          <div className="mx-auto w-full max-w-2xl px-4  z-0">
            <div className="flex flex-col gap-4 rounded-2xl p-8 pt-5 shadow-2xl bg-gradient-to-tr from-white/4 via-white/2 to-transparent backdrop-blur-md border border-white/10">
              <ul className="flex flex-col gap-3 w-full">
                {tasks.map((t) => (
                  <TaskItem
                    key={t.id}
                    id={t.id}
                    text={t.text}
                    starred_in={t.starred}
                    bg_theme={t.theme}
                    onDelete={handleDelete}
                    onToggleStar={toggleStar}
                    onSetTheme={setTheme}
                    completed={t.completed}
                    onToggleComplete={toggleComplete}
                  />
                ))}
              </ul>
            </div>
          </div>
        )}
        <footer className="mt-auto w-full py-4">
          <p className="text-center text-sm text-gray-300">
            Made by <span className="font-semibold">❤️ Badal Ramteke 🚩</span>
          </p>
        </footer>
      </div>
    </>
  );
}

export default App
