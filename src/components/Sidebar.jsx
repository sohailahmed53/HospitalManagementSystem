import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 bg-gray-100 h-screen p-4">
      <h2 className="text-xl font-bold mb-4">Admin Menu</h2>
      <ul className="space-y-2">
        <li>
          <Link to="/admin" className="text-blue-600 hover:underline">
            Dashboard
          </Link>
        </li>
        <li>
          <Link to="/admin/patients" className="text-blue-600 hover:underline">
            Patients
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
