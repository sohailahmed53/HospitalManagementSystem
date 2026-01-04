import axios from "./axios";

const DOCTOR_URL = "/doctors";

export const getDoctors = async () => {
  const res = await axios.get(DOCTOR_URL);
  return res.data;
};

export const addDoctor = async (doctor) => {
  const res = await axios.post(DOCTOR_URL, doctor);
  return res.data;
};

export const updateDoctor = async (id, doctor) => {
  const res = await axios.put(`${DOCTOR_URL}/${id}`, doctor);
  return res.data;
};

export const deleteDoctor = async (id) => {
  const res = await axios.delete(`${DOCTOR_URL}/${id}`);
  return res.data;
};
