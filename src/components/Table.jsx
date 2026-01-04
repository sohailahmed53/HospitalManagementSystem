import React from "react";

function Table({ data, onEdit, onDelete }) {
  return (
    <table className="w-full border-collapse border border-gray-300">
      <thead>
        <tr className="bg-gray-200">
          <th className="border p-2">ID</th>
          <th className="border p-2">Name</th>
          <th className="border p-2">Age</th>
          <th className="border p-2">Gender</th>
          <th className="border p-2">Contact</th>
          <th className="border p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.id}>
            <td className="border p-2">{item.id}</td>
            <td className="border p-2">{item.name}</td>
            <td className="border p-2">{item.age}</td>
            <td className="border p-2">{item.gender}</td>
            <td className="border p-2">{item.contact}</td>
            <td className="border p-2 space-x-2">
              <button
                className="bg-yellow-400 px-2 py-1 rounded"
                onClick={() => onEdit(item)}
              >
                Edit
              </button>
              <button
                className="bg-red-500 px-2 py-1 rounded text-white"
                onClick={() => onDelete(item.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Table;
