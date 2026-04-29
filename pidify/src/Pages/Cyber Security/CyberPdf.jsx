import React from "react";
import CompSidebar from "../../component/FpasSidebar";
import LevelCyb1 from "../../component/Course Materials/Cyber Security Dept/LevelCyb1";

const CyberPdf = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar Section */}
      <div className="w-64 bg-gray-900 text-white flex flex-col min-h-screen">
        <CompSidebar />
      </div>

      {/* Main Content Section */}
      <div className="flex-1 p-6 md:p-8 overflow-y-auto">
        <LevelCyb1 />
      </div>
    </div>
  );
};

export default CyberPdf;
