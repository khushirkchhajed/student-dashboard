// src/DashboardLayout.jsx
import { useState } from "react";
import {
  Bell,
  Home,
  BookOpen,
  BarChart2,
  Settings,
  User,
  ClipboardList,
  MessageSquare,
  Folder,
} from "lucide-react";
import Calendar from "./Calendar";
import ViewToggle from "./ViewToggle";

export default function DashboardLayout() {
  const [active, setActive] = useState("dashboard");

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: <Home size={20} /> },
    { id: "courses", label: "Courses", icon: <BookOpen size={20} /> },
    { id: "assignments", label: "Assignments", icon: <ClipboardList size={20} /> },
    { id: "grades", label: "Grades", icon: <BarChart2 size={20} /> },
    { id: "calendar", label: "Calendar", icon: <BarChart2 size={20} /> },
    { id: "profile", label: "Profile", icon: <User size={20} /> },
    { id: "discussions", label: "Discussions", icon: <MessageSquare size={20} /> },
    { id: "files", label: "Files", icon: <Folder size={20} /> },
    { id: "settings", label: "Settings", icon: <Settings size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col">
        <div className="p-4 font-bold text-xl border-b">EzLearn</div>
        <div className="p-4 flex items-center gap-3 border-b">
          <img
            src="https://i.pravatar.cc/40"
            alt="profile"
            className="rounded-full w-10 h-10"
          />
          <div>
            <p className="font-semibold">Suvajit Yogi</p>
            <p className="text-xs text-gray-500">Suvajit.Yogi@ezlearn.edu</p>
          </div>
        </div>
        <nav className="flex-1 p-2">
          {menuItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${
                active === item.id
                  ? "bg-blue-100 text-blue-600"
                  : "hover:bg-gray-100"
              }`}
            >
              {item.icon}
              {item.label}
            </div>
          ))}
        </nav>
        <div className="p-4 border-t">Profile</div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col">
        {/* Top bar */}
        <header className="flex items-center justify-between bg-white p-4 shadow">
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Search courses, people or content..."
              className="border rounded-lg px-4 py-2 w-96"
            />
          </div>
          <div className="flex items-center gap-5">
            <Bell className="text-xl cursor-pointer" />
            <img
              src="https://i.pravatar.cc/35"
              alt="profile"
              className="rounded-full w-9 h-9"
            />
          </div>
        </header>

        {/* Dashboard View */}
        {active === "dashboard" && (
          <>
            {/* Welcome card */}
            <div className="p-4">
              <div className="bg-gradient-to-r from-blue-600 to-purple-500 text-white p-5 rounded-lg shadow">
                <h2 className="font-bold text-lg">Welcome Suvajit!</h2>
                <p>You have 8 submissions to review and 4 upcoming deadlines.</p>
              </div>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-4 gap-4 px-4">
              {[
                { label: "Enrolled Courses", value: "4", color: "bg-blue-100" },
                { label: "Completed", value: "5", color: "bg-green-100" },
                { label: "Pending", value: "2", color: "bg-yellow-100" },
                { label: "Avg Grade", value: "A+", color: "bg-pink-100" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="bg-white p-4 rounded-lg shadow flex items-center gap-3"
                >
                  <div className={`p-3 rounded-lg ${stat.color}`}>
                    <BookOpen />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                    <p className="text-xl font-bold">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* My Courses + Right sidebar */}
            <div className="flex flex-1 gap-4 p-4">
              {/* My Courses */}
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-3">My Courses</h3>
                <ViewToggle
                  courses={[
                    {
                      code: "CS101",
                      grade: "A-",
                      title: "Introduction to Computer Science",
                      teacher: "Dr. Charulata",
                      modules: "9/12 Module",
                      progress: 75,
                      img: "https://via.placeholder.com/80x50",
                    },
                    {
                      code: "MKT201",
                      grade: "A",
                      title: "Digital Marketing Fundamentals",
                      teacher: "Prof. Rohan",
                      modules: "7/08 Module",
                      progress: 88,
                      img: "https://via.placeholder.com/80x50",
                    },
                    {
                      code: "DB505",
                      grade: "B+",
                      title: "Database Management Systems",
                      teacher: "",
                      modules: "8/15 Module",
                      progress: 60,
                      img: "https://via.placeholder.com/80x50",
                    },
                  ]}
                />
              </div>

              {/* Right sidebar */}
              <div className="w-80 space-y-4">
                <div className="bg-white p-4 rounded-lg shadow">
                  <h4 className="font-bold mb-2">Upcoming Assignments</h4>
                  <ul className="text-sm space-y-2">
                    <li>
                      <span className="text-blue-500">•</span> Final Project - Web Application <br />
                      <span className="text-gray-500">CS101 • Due 2025-09-23</span>
                    </li>
                    <li>
                      <span className="text-blue-500">•</span> Short Story Draft <br />
                      <span className="text-gray-500">ENG301 • Due 2025-08-03</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white p-4 rounded-lg shadow">
                  <h4 className="font-bold mb-2">Recent Announcements</h4>
                  <ul className="text-sm space-y-3">
                    <li>
                      <span className="text-red-500 font-bold">URGENT</span> Final Exam Schedule Released <br />
                      <span className="text-gray-500 text-xs">CS101 • 2025-12-01</span>
                      <p className="text-xs text-gray-500">
                        The final exam schedule has been posted. Please check
                        your course page for details.
                      </p>
                    </li>
                    <li>
                      New Resources Added <br />
                      <span className="text-gray-500 text-xs">MKT201 • 2025-10-01</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Calendar View */}
        {active === "calendar" && <Calendar />}
      </main>
    </div>
  );
}
