// src/Calendar.jsx
import React, { useState } from "react";
import { FaCalendarAlt, FaClock } from "react-icons/fa";

const Calendar = () => {
  const [view, setView] = useState("Week");
  const [weekOffset, setWeekOffset] = useState(0);

  const today = new Date();
  const todayDay = today.toLocaleDateString("en-US", { weekday: "long" });
  const todayDate = today.getDate();
  const monthYear = today.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const fullToday = today.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  // Generate week (Mon–Sat)
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay() + 1 + weekOffset * 7);
  const weekDays = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    return {
      day: d.toLocaleDateString("en-US", { weekday: "long" }),
      date: d.getDate(),
      fullDate: d.toDateString(),
    };
  });

  // Time slots (6AM–10PM)
  const times = [];
  for (let h = 6; h <= 22; h++) {
    const hour = h % 12 || 12;
    const ampm = h < 12 ? "AM" : "PM";
    times.push(`${hour}:00 ${ampm}`);
  }

  // Example schedule
  const schedule = [
    {
      title: "Lecture on Modern Physics",
      detail: "Quantum basics",
      start: "09:00 AM",
      end: "09:45 AM",
      duration: "45min",
      day: todayDay,
    },
    {
      title: "Lab Experiment",
      detail: "Optics practical",
      start: "11:00 AM",
      end: "12:00 PM",
      duration: "1h",
      day: todayDay,
    },
    {
      title: "Group Study",
      detail: "Problem solving session",
      start: "03:00 PM",
      end: "04:00 PM",
      duration: "1h",
      day: todayDay,
    },
  ];

  // helper: convert "HH:MM AM/PM" → minutes since midnight
  const parseTime = (t) => {
    const [time, ampm] = t.split(" ");
    let [h, m] = time.split(":").map(Number);
    if (ampm === "PM" && h !== 12) h += 12;
    if (ampm === "AM" && h === 12) h = 0;
    return h * 60 + m;
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-72 bg-white rounded-r-2xl shadow p-6 flex flex-col">
        <h2 className="text-lg font-semibold mb-4">Today</h2>
        <div className="space-y-4">
          {schedule
            .filter((event) => event.day === todayDay)
            .map((event, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-gray-50 border hover:shadow-md transition"
              >
                <p className="text-sm text-gray-500">
                  {event.start} – {event.end}
                </p>
                <h3 className="font-semibold text-gray-800">{event.title}</h3>
                <p className="text-sm text-gray-500">{event.detail}</p>
                <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
                  <FaClock className="text-blue-500" />
                  {event.duration}
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Main Calendar */}
      <div className="flex-1 bg-white rounded-l-2xl shadow p-6 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 text-gray-700 font-medium">
            <FaCalendarAlt className="text-lg" />
            <span>{monthYear}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setWeekOffset(weekOffset - 1)}
              className="w-8 h-8 border rounded-full flex items-center justify-center hover:bg-gray-100"
            >
              ‹
            </button>
            <span className="px-3 py-1 bg-black text-white rounded-lg text-sm">
              Today {fullToday}
            </span>
            <button
              onClick={() => setWeekOffset(weekOffset + 1)}
              className="w-8 h-8 border rounded-full flex items-center justify-center hover:bg-gray-100"
            >
              ›
            </button>
          </div>
          <div className="flex items-center gap-2">
            {["Week", "Month", "Day"].map((btn) => (
              <button
                key={btn}
                onClick={() => setView(btn)}
                className={`px-3 py-1 rounded-lg text-sm border ${
                  view === btn
                    ? "bg-black text-white"
                    : "hover:bg-gray-100"
                }`}
              >
                {btn}
              </button>
            ))}
          </div>
        </div>

        {/* === Week View === */}
        {view === "Week" && (
          <>
            {/* Days Row */}
            <div className="grid grid-cols-7 gap-2 text-center mb-4">
              <div></div>
              {weekDays.map(({ day, date }) => (
                <div
                  key={day}
                  className={`px-3 py-2 rounded-lg cursor-pointer text-sm ${
                    day === todayDay
                      ? "bg-blue-600 text-white font-semibold"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {day.slice(0, 3)} {date}
                </div>
              ))}
            </div>

            {/* Time slots + schedule grid */}
            <div className="grid grid-cols-7 border-t">
              {/* Time labels */}
              <div className="flex flex-col text-xs text-gray-600">
                {times.map((t, idx) => (
                  <div
                    key={idx}
                    className="h-16 border-b flex items-start justify-end pr-2 pt-1"
                  >
                    {t}
                  </div>
                ))}
              </div>

              {/* Day columns */}
              {weekDays.map(({ day }) => (
                <div key={day} className="relative border-l">
                  {times.map((_, idx) => (
                    <div key={idx} className="h-16 border-b" />
                  ))}

                  {/* Events */}
                  {schedule
                    .filter((e) => e.day === day)
                    .map((event, idx) => {
                      const startMins = parseTime(event.start);
                      const endMins = parseTime(event.end);
                      const slotHeight = 64; // px per hour
                      const baseMins = 6 * 60; // 6 AM
                      const top = ((startMins - baseMins) / 60) * slotHeight;
                      const height =
                        ((endMins - startMins) / 60) * slotHeight - 4;

                      return (
                        <div
                          key={idx}
                          className="absolute left-1 right-1 px-2 py-1 rounded-lg bg-blue-500 text-white shadow-sm text-xs overflow-hidden"
                          style={{ top: `${top}px`, height: `${height}px` }}
                        >
                          <p className="font-semibold truncate">
                            {event.title}
                          </p>
                          <p>
                            {event.start} – {event.end}
                          </p>
                        </div>
                      );
                    })}
                </div>
              ))}
            </div>
          </>
        )}

        {/* Day View */}
        {view === "Day" && (
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold mb-4">
              {todayDay}, {fullToday}
            </h3>
            {schedule
              .filter((e) => e.day === todayDay)
              .map((event, idx) => (
                <div
                  key={idx}
                  className="p-4 mb-3 rounded-xl bg-blue-100 text-blue-900 shadow-sm"
                >
                  <p className="text-sm">
                    {event.start} – {event.end}
                  </p>
                  <h4 className="font-semibold">{event.title}</h4>
                  <p className="text-xs">{event.detail}</p>
                </div>
              ))}
          </div>
        )}

        {/* Month View */}
        {view === "Month" && (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            📅 Month view coming soon...
          </div>
        )}
      </div>
    </div>
  );
};

export default Calendar;
