import React from "react";

function Navbar() {
  return (
    <div className="w-full bg-gray-200 p-4 flex justify-between">
      <h1 className="text-lg font-bold">Hospital Management System</h1>
      <button className="bg-red-500 text-white px-3 py-1 rounded">Logout</button>
    </div>
  );
}

export default Navbar;
