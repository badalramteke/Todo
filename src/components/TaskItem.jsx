import React, { useState, useRef, useEffect, memo } from "react";

function TaskItem({ id, text, starred_in, bg_theme, completed = false, onDelete, onToggleStar, onSetTheme, onToggleComplete }) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [isChecked, setIsChecked] = useState(completed);
  const pickerRef = useRef(null);

  // map Tailwind bg classes to hex so we can apply inline RGBA backgrounds
  const themeColorMap = {
    "bg-blue-300": "#93C5FD",
    "bg-green-300": "#86EFAC",
    "bg-yellow-300": "#FDE68A",
    "bg-red-300": "#FCA5A5",
  };

  const hexToRgba = (hex, alpha = 0.12) => {
    if (!hex) return undefined;
    const parsed = hex.replace("#", "");
    const bigint = parseInt(parsed, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  useEffect(() => {
    function onDocClick(e) {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) {
        setPickerOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const checkHandle = (e) => {
    const next = e.target.checked;
    setIsChecked(next);
    if (onToggleComplete) onToggleComplete(id, next);
  };

  const bgStyle = bg_theme
    ? {
        backgroundColor: hexToRgba(themeColorMap[bg_theme], 0.16),
        borderColor: hexToRgba(themeColorMap[bg_theme], 0.28),
      }
    : {};


  return (
    <li
      style={bgStyle}
      className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl p-3 transition-transform duration-200 transform bg-white/5 border border-gray-600 backdrop-blur-sm shadow-sm hover:shadow-lg hover:-translate-y-1 `}
      
    >
      {/* Left Side */}
      <div className="flex flex-1 min-w-0 items-center gap-3">
        {/* Custom styled checkbox (accessible) */}
        <label className="relative inline-flex items-center">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={isChecked}
            onChange={checkHandle}
          />
          <span className="flex h-5 w-5 items-center justify-center rounded-md border border-gray-300 bg-white text-transparent shadow-sm transition-all duration-150 ease-in-out peer-checked:bg-blue-600 peer-checked:border-transparent peer-checked:text-white peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300">
            {/* check icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className={`h-4 w-4 transform transition-transform duration-150 ${
                isChecked ? "scale-100" : "scale-75"
              }`}
              aria-hidden="true"
            >
              <path
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </span>
        </label>
        <span
          className={`flex-1 min-w-0 text-sm text-gray-100 sm:text-base break-all whitespace-normal overflow-hidden ${
            isChecked ? "line-through text-gray-300" : ""
          } `}
        >
          {text}
        </span>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
        {/* Star */}
        <button
          type="button"
          title={starred_in ? "Unmark Important" : "Mark Important"}
          aria-pressed={starred_in}
          onClick={() => onToggleStar(id)}
          className={`rounded-full p-2 transition-transform transform focus:outline-none focus:ring-2 focus:ring-offset-1 ${
            starred_in
              ? "bg-yellow-50 text-yellow-500 hover:scale-110"
              : "text-gray-400 hover:bg-yellow-50 hover:text-yellow-400 hover:scale-105"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            stroke="none"
            className={`h-5 w-5 transition-transform duration-200 ${
              starred_in ? "scale-110" : "scale-100"
            }`}
            aria-hidden="true"
          >
            <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.402 8.176L12 18.896l-7.336 3.874 1.402-8.176L.132 9.21l8.2-1.192z" />
          </svg>
        </button>

        {/* Theme Picker */}
        <div className="relative" ref={pickerRef}>
          <button
            type="button"
            aria-haspopup="true"
            aria-expanded={pickerOpen}
            title="Choose Theme"
            onClick={() => setPickerOpen((v) => !v)}
            className="cursor-pointer rounded-full p-2 no-underline transition hover:bg-purple-100"
          >
            🎨
          </button>

          {pickerOpen && (
            <div className="absolute top-10 right-0 z-50 flex gap-2 rounded-xl bg-white p-2 shadow-md">
              {[
                "bg-blue-300",
                "bg-green-300",
                "bg-yellow-300",
                "bg-red-300",
              ].map((color) => (
                <button
                  key={color}
                  type="button"
                  aria-label={`Select ${color}`}
                  onClick={() => {
                    onSetTheme(id, color);
                    setPickerOpen(false);
                  }}
                  className={`h-6 w-6 rounded-full ${color} transition transform hover:scale-110 focus:outline-none ${
                    bg_theme === color ? "ring-2 ring-offset-1 ring-white" : ""
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Delete */}
        <button
          className="rounded-full pt-1.5 pb-1.5"
          onClick={() => onDelete(id)}
        >
          <abbr
            title="Delete Task"
            className="cursor-pointer rounded-full p-2 no-underline transition hover:bg-red-100"
          >
            ❌
          </abbr>
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
