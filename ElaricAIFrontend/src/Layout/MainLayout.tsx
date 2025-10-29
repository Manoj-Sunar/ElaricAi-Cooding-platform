import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar";

const MainLayout: React.FC = () => {
  return (
    <div className="flex flex-col h-screen bg-[#151315] text-gray-100 overflow-hidden">
      {/* 🌐 Sticky Navbar */}
      <header className="shrink-0 sticky top-0 z-50 backdrop-blur-md border-neutral-800 ">
        <Navbar />
      </header>

      {/* 🧱 Main Content Area (fills remaining height) */}
      <main className="flex-1 overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
