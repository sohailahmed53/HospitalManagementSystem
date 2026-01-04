import axios from "./axios";

const APPOINTMENT_URL = "/appointments";

// export const getAppointments = async () => {
//   const res = await axios.get(APPOINTMENT_URL);
//   return res.data;
// };

export const addAppointment = async (appointment) => {
  const res = await axios.post(APPOINTMENT_URL, appointment);
  return res.data;
};

export const updateAppointment = async (id, appointment) => {
  const res = await axios.put(`${APPOINTMENT_URL}/${id}`, appointment);
  return res.data;
};

export const deleteAppointment = async (id) => {
  const res = await axios.delete(`${APPOINTMENT_URL}/${id}`);
  return res.data;
};



// src/api/appointmentApi.js
// import axios from "./axios";

export const getAppointments = async () => {
  const res = await axios.get("/appointments");
  return res.data;
};

export const updateAppointmentStatus = async (id, status) => {
  const res = await axios.put(`/appointments/${id}/status`, { status });
  return res.data;
};

