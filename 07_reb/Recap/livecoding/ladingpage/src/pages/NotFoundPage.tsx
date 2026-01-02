//import React from "react";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 sm:p-6 ">
      <div className="text-center max-w-lg mx-auto bg-white p-8 sm:p-12 rounded-xl shadow-xl">
        <p className="text-9xl font-bold text-blue-700  mb-4 ">404</p>

        {/* 2. Hauptnachricht */}
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
          Seite nicht gefunden 😔
        </h1>

        <p className="text-lg text-gray-600 mb-8">
          Hoppla! Die von Ihnen gesuchte Seite existiert nicht oder wurde
          verschoben.
        </p>
      </div>
    </div>
  );
};

export default NotFoundPage;
