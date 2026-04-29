import React from "react";
import { Link } from "react-router-dom";

const LevelSoft1 = () => {
  return (
    <section className="flex-1 p-6 md:p-8 bg-gray-50 min-h-screen overflow-y-auto">
      {/* Title Section */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">
          Access 100 Level Course Materials
        </h1>

        {/* Search Box */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search course materials..."
            className="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-[#006666] focus:outline-none"
          />
        </div>

        {/* Filter Links */}
        <div className="flex flex-wrap gap-3 mb-10">
          <Link
            to="software-engineering/100"
            className="px-4 py-2 bg-[#006666] text-white rounded-lg shadow-md hover:bg-[#00666] transition"
          >
            100 LVL
          </Link>

          <Link
            to="/software-engineering/200"
            className="px-4 py-2 bg-white text-gray-700 border rounded-lg hover:bg-blue-100 transition"
          >
            200 LVL
          </Link>

          <Link
            to="/software-engineering/300"
            className="px-4 py-2 bg-white text-gray-700 border rounded-lg hover:bg-blue-100 transition"
          >
            300 LVL
          </Link>

          <Link
            to="/software-engineering/400"
            className="px-4 py-2 bg-white text-gray-700 border rounded-lg hover:bg-blue-100 transition"
          >
            400 LVL
          </Link>
        </div>
      </div>

      {/* PDF Grid */}
      <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[
          { title: "SEN 111", pages: 12 },
          { title: "COS 110", pages: 16 },
          { title: "CHM 101", pages: 14 },
          { title: "PHY 101", pages: 18 },
          { title: "SEN 101", pages: 23 },
          { title: "COS 101", pages: 26 },
          { title: "MTH 101", pages: 8 },
          { title: "SEN 102", pages: 8 },
        ].map((pdf, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition flex flex-col items-center text-center"
          >
            <img
              // src="/assets/images/pdf-icon.png"
              src="/Images/pdf-icon.png"
              alt=""
              className="w-24 h-24 object-contain mb-4"
            />
            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                {pdf.title}
              </h2>
              <p className="text-gray-500 text-sm">{pdf.pages} Pages</p>
            </div>
          </div>
        ))}
      </main>
    </section>
  );
};

export default LevelSoft1;
