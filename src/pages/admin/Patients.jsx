import React from "react";

function Patients({ patients, onEdit, onDelete }) {
  return (
    <div>
      <h2 className="text-xl font-bold mb-2"></h2>
      <table className="w-full border">
        <thead>
          <tr>
            <th className="border px-2">ID</th>
            <th className="border px-2">Name</th>
            <th className="border px-2">Age</th>
            <th className="border px-2">Gender</th>
            <th className="border px-2">Contact</th>
            <th className="border px-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((p) => (
            <tr key={p.id}>
              <td className="border px-2">{p.id}</td>
              <td className="border px-2">{p.name}</td>
              <td className="border px-2">{p.age}</td>
              <td className="border px-2">{p.gender}</td>
              <td className="border px-2">{p.contact}</td>
              <td className="border px-2">
                
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Patients;
