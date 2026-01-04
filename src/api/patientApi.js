import axios from "./axios"; // base axios instance

const PATIENT_URL = "/patients"; // remove the extra /api

export const getPatients = async () => {
  const res = await axios.get(PATIENT_URL);
  return res.data;
};

export const addPatient = async (patient) => {
  const res = await axios.post(PATIENT_URL, patient);
  return res.data;
};

export const updatePatient = async (id, patient) => {
  const res = await axios.put(`${PATIENT_URL}/${id}`, patient);
  return res.data;
};

export const deletePatient = async (id) => {
  const res = await axios.delete(`${PATIENT_URL}/${id}`);
  return res.data;
};
