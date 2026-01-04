import React from "react";

function Doctor({ doctors, onEdit, onDelete }) {
  return (
    <div>
      <h2 className="text-xl font-bold mb-2">Doctors</h2>
      <table className="w-full border">
        <thead>
          <tr>
            <th className="border px-2">ID</th>
            <th className="border px-2">Name</th>
            <th className="border px-2">Specialization</th>
            <th className="border px-2">Contact</th>
            <th className="border px-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map((d) => (
            <tr key={d.id}>
              <td className="border px-2">{d.id}</td>
              <td className="border px-2">{d.name}</td>
              <td className="border px-2">{d.specialization}</td>
              <td className="border px-2">{d.contact}</td>
              <td className="border px-2">
                <button
                  className="px-2 py-1 bg-yellow-500 text-white mr-2 rounded"
                  onClick={() => onEdit(d)}
                >
                  Edit
                </button>
                <button
                  className="px-2 py-1 bg-red-500 text-white rounded"
                  onClick={() => onDelete(d.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Doctor;
