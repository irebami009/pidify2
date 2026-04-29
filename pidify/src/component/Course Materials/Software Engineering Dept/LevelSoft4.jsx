import React from "react";
import { Link } from "react-router-dom";

const LevelSoft4 = () => {
  const pdfMaterials = [
    { title: "SEN 401", pages: 25 },
    { title: "SEN 402", pages: 21 },
    { title: "MTH 401", pages: 19 },
    { title: "STA 401", pages: 17 },
    { title: "SEN 403", pages: 24 },
    { title: "CSC 404", pages: 22 },
    { title: "GST 401", pages: 12 },
    { title: "CSC 405", pages: 26 },
  ];

  return (
    <section className="flex-1 bg-gray-50 min-h-screen p-6 md:p-10 overflow-y-auto">
      {/* Page Header */}
      <header className="mb-10">
        <h1 className="text-3xl font-semibold text-gray-800 mb-4">
          Access 300 Level Course Materials
        </h1>

        {/* Search Box */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search course materials..."
            className="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-[#006666] focus:outline-none"
          />
        </div>

        {/* Level Navigation */}
        <nav className="flex flex-wrap gap-3">
          <Link
            to="/software-engineering/100"
            className="px-4 py-2 bg-white text-gray-700 border rounded-lg hover:bg-blue-100 transition"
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
             className="px-4 py-2 bg-[#006666] text-white rounded-lg shadow-md hover:bg-[#005555] transition"
          >
            400 LVL
          </Link>
        </nav>
      </header>

      {/* PDF Materials Grid */}
      <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {pdfMaterials.map((pdf, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md p-5 flex flex-col items-center text-center hover:shadow-lg transition"
          >
            <img
              src="/Images/pdf-icon.png"
              alt={`${pdf.title} Icon`}
              className="w-24 h-24 mb-4 object-contain"
            />
            <h2 className="text-lg font-semibold text-gray-800">
              {pdf.title}
            </h2>
            <p className="text-gray-500 text-sm">{pdf.pages} Pages</p>
          </div>
        ))}
      </main>
    </section>
  );
};

export default LevelSoft4;
