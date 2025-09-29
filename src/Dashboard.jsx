import React from "react";
import Sidebar from "../components/Sidebar";
import QuickStats from "../components/QuickStats";

const Dashboard = () => {
  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-6 bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-4">
          Welcome Professor, Daniel Wilson!
        </h1>
        
        {/* Quick Stats */}
        <QuickStats />

        {/* Add your courses or other sections here */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Your Courses</h2>
          {/* Your courses grid/list component will go here */}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
