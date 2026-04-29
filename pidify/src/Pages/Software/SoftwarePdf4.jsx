import React from "react";
import CompSidebar from "../../component/FpasSidebar";
import LevelSoft1 from "../../component/Course Materials/Software Engineering Dept/LevelSoft1";
import LevelSoft4 from "../../component/Course Materials/Software Engineering Dept/LevelSoft4";
const SoftwarePdf4 = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar Section */}
      <div className="w-64 bg-gray-900 text-white flex flex-col min-h-screen">
        <CompSidebar />
      </div>

      {/* Main Content Section */}
      <div className="flex-1 p-6 md:p-8 overflow-y-auto">
        <LevelSoft4 />
      </div>
    </div>
  );
};

export default SoftwarePdf4;
