import React, { useState } from "react";

function AppointmentModal({ patients, doctors, onSave, onClose }) {
  const [form, setForm] = useState({
    patientId: "",
    doctorId: "",
    appointmentDate: "",
    status: "SCHEDULED",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white p-6 rounded w-96">
        <h2 className="text-xl font-bold mb-3">Add Appointment</h2>

        <form onSubmit={submit} className="space-y-3">
          <select name="patientId" onChange={handleChange} required>
            <option value="">Select Patient</option>
            {patients.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          <select name="doctorId" onChange={handleChange} required>
            <option value="">Select Doctor</option>
            {doctors.map(d => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>

          <input
            type="datetime-local"
            name="appointmentDate"
            onChange={handleChange}
            required
          />

          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Save
          </button>
        </form>

        <button onClick={onClose} className="mt-3 text-red-500">Close</button>
      </div>
    </div>
  );
}

export default AppointmentModal;
