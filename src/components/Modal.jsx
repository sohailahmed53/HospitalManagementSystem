import React, { useState, useEffect } from "react";
import FormInput from "./FormInput";

function Modal({ title, onClose, onSave, initialData }) {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    contact: "",
  });

  useEffect(() => {
    if (initialData) setForm(initialData);
  }, [initialData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded w-96">
        <h2 className="text-xl font-bold mb-4">{title}</h2>
        <form onSubmit={handleSubmit} className="space-y-2">
          <FormInput label="Name" name="name" value={form.name} onChange={handleChange} />
          <FormInput label="Age" name="age" value={form.age} onChange={handleChange} />
          <FormInput label="Gender" name="gender" value={form.gender} onChange={handleChange} />
          <FormInput label="Contact" name="contact" value={form.contact} onChange={handleChange} />
          <div className="flex justify-end space-x-2 mt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-400 rounded">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Modal;
