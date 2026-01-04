import React from "react";

function FormInput({ label, name, value, onChange }) {
  return (
    <div className="flex flex-col">
      <label className="mb-1 font-semibold">{label}</label>
      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        className="border px-2 py-1 rounded"
      />
    </div>
  );
}

export default FormInput;
