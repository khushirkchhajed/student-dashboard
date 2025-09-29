import { useState } from "react";

export default function ViewToggle({ courses }) {
  const [view, setView] = useState("list");

  return (
    <div>
      {/* Toggle Buttons */}
      <div className="flex justify-end gap-2 mb-4">
        <button
          onClick={() => setView("list")}
          className={`p-2 rounded-lg border transition ${
            view === "list"
              ? "bg-gray-100 border-gray-300"
              : "bg-white hover:bg-gray-50"
          }`}
          title="List View"
        >
          {/* List icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h7"
            />
          </svg>
        </button>

        <button
          onClick={() => setView("grid")}
          className={`p-2 rounded-lg border transition ${
            view === "grid"
              ? "bg-blue-100 border-blue-300"
              : "bg-white hover:bg-gray-50"
          }`}
          title="Grid View"
        >
          {/* Grid icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"
            />
          </svg>
        </button>
      </div>

      {/* Courses List/Grid */}
      <div
        className={
          view === "grid"
            ? "grid grid-cols-2 gap-4"
            : "flex flex-col gap-4"
        }
      >
        {courses.map((course, i) => (
          <div
            key={i}
            className="bg-white p-4 rounded-lg shadow flex gap-4"
          >
            <img
              src={course.img}
              alt={course.title}
              className="w-20 h-16 rounded-lg object-cover"
            />
            <div className="flex-1">
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>{course.code}</span>
                <span>{course.modules}</span>
              </div>
              <h4 className="font-bold">{course.title}</h4>
              <p className="text-gray-500 text-sm">{course.teacher}</p>
              <div className="mt-2">
                <p className="text-xs mb-1">Progress</p>
                <div className="h-2 bg-gray-200 rounded-full">
                  <div
                    className="h-full bg-blue-500 rounded-full"
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
