import React, { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import Modal from "../../components/Modal";
import Patients from "./Patients";
import Doctor from "./Doctor";
import AppointmentModal from "../../components/AppointmentModal";

import {
  getPatients,
  addPatient,
  updatePatient,
  deletePatient,
} from "../../api/patientApi";

import {
  getDoctors,
  addDoctor,
  updateDoctor,
  deleteDoctor,
} from "../../api/doctorApi";

import {
  getAppointments,
  addAppointment,
} from "../../api/appointmentApi";

function AdminDashboard() {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);
  const [modalType, setModalType] = useState(""); // patient | doctor

  const [showAppointmentModal, setShowAppointmentModal] = useState(false);

  // ================= FETCH DATA =================
  const fetchPatientsAndDoctors = async () => {
    setLoading(true);
    const p = await getPatients();
    const d = await getDoctors();
    setPatients(p);
    setDoctors(d);
    setLoading(false);
  };

  const fetchAppointments = async () => {
    const a = await getAppointments();
    setAppointments(a);
  };

  useEffect(() => {
    fetchPatientsAndDoctors();
    fetchAppointments();
  }, []);

  // ================= SAVE =================
  const handleSave = async (data) => {
    if (modalType === "patient") {
      editData
        ? await updatePatient(editData.id, data)
        : await addPatient(data);
    }

    if (modalType === "doctor") {
      editData
        ? await updateDoctor(editData.id, data)
        : await addDoctor(data);
    }

    setShowModal(false);
    setEditData(null);
    fetchPatientsAndDoctors();
  };

  const handleAppointmentSave = async (appointment) => {
    await addAppointment(appointment);
    setShowAppointmentModal(false);
    fetchAppointments();
  };

  // ================= EDIT / DELETE =================
  const handleEdit = (type, data) => {
    setModalType(type);
    setEditData(data);
    setShowModal(true);
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm("Are you sure?")) return;

    if (type === "patient") await deletePatient(id);
    if (type === "doctor") await deleteDoctor(id);

    fetchPatientsAndDoctors();
  };

  // ================= UI =================
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <div className="p-4">
          <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

          {/* ================= PATIENTS ================= */}
          <section className="mb-8">
            <h2 className="text-xl font-bold mb-2">Patients</h2>
            <button
              className="bg-blue-500 text-white px-4 py-2 mb-3 rounded"
              onClick={() => {
                setModalType("patient");
                setShowModal(true);
              }}
            >
              Add Patient
            </button>

            {loading ? (
              <p>Loading...</p>
            ) : (
              <Patients
                patients={patients}
                onEdit={(p) => handleEdit("patient", p)}
                onDelete={(id) => handleDelete("patient", id)}
              />
            )}
          </section>

          {/* ================= DOCTORS ================= */}
          <section className="mb-8">
            <h2 className="text-xl font-bold mb-2">Doctors</h2>
            <button
              className="bg-green-500 text-white px-4 py-2 mb-3 rounded"
              onClick={() => {
                setModalType("doctor");
                setShowModal(true);
              }}
            >
              Add Doctor
            </button>

            {loading ? (
              <p>Loading...</p>
            ) : (
              <Doctor
                doctors={doctors}
                onEdit={(d) => handleEdit("doctor", d)}
                onDelete={(id) => handleDelete("doctor", id)}
              />
            )}
          </section>

          {/* ================= APPOINTMENTS ================= */}
          <section>
            <h2 className="text-xl font-bold mb-2">Appointments</h2>

            <button
              className="bg-purple-600 text-white px-4 py-2 mb-3 rounded"
              onClick={() => setShowAppointmentModal(true)}
            >
              Add Appointment
            </button>

            <table className="w-full border">
              <thead>
                <tr>
                  <th className="border px-2">ID</th>
                  <th className="border px-2">Patient</th>
                  <th className="border px-2">Doctor</th>
                  <th className="border px-2">Date</th>
                  <th className="border px-2">Time</th>
                  <th className="border px-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((a) => (
                  <tr key={a.id}>
                    <td className="border px-2">{a.id}</td>
                    <td className="border px-2">{a.patient?.name}</td>
                    <td className="border px-2">{a.doctor?.name}</td>
                    <td className="border px-2">{a.appointmentDate}</td>
                    <td className="border px-2">{a.appointmentTime}</td>
                    <td className="border px-2">{a.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* ================= MODALS ================= */}
          {showModal && (
            <Modal
              title={
                modalType === "patient"
                  ? editData
                    ? "Edit Patient"
                    : "Add Patient"
                  : editData
                  ? "Edit Doctor"
                  : "Add Doctor"
              }
              onClose={() => {
                setShowModal(false);
                setEditData(null);
              }}
              onSave={handleSave}
              initialData={editData}
            />
          )}

          {showAppointmentModal && (
            <AppointmentModal
              patients={patients}
              doctors={doctors}
              onSave={handleAppointmentSave}
              onClose={() => setShowAppointmentModal(false)}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
