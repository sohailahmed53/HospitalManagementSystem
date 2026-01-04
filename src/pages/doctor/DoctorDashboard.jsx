// src/pages/doctor/DoctorDashboard.jsx
import React, { useEffect, useState, useContext } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { AuthContext } from "../../auth/AuthContext";
import { getPatients } from "../../api/patientApi";
import { getAppointments, updateAppointmentStatus } from "../../api/appointmentApi";

function DoctorDashboard() {
  const { user } = useContext(AuthContext); // logged-in doctor
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loadingPatients, setLoadingPatients] = useState(true);
  const [loadingAppointments, setLoadingAppointments] = useState(true);

  // Fetch patients assigned to this doctor
  const fetchPatients = async () => {
    setLoadingPatients(true);
    try {
      const allPatients = await getPatients();
      const allAppointments = await getAppointments();
      const assignedPatientIds = allAppointments
        .filter(a => a.doctor_id === user.id)
        .map(a => a.patient_id);
      const assignedPatients = allPatients.filter(p =>
        assignedPatientIds.includes(p.id)
      );
      setPatients(assignedPatients);
    } catch (err) {
      console.error("Error fetching patients:", err);
    }
    setLoadingPatients(false);
  };

  // Fetch appointments with patient names
  const fetchAppointments = async () => {
    setLoadingAppointments(true);
    try {
      const allAppointments = await getAppointments();
      const allPatients = await getPatients();
      const patientMap = {};
      allPatients.forEach(p => (patientMap[p.id] = p.name));

      const doctorAppointments = allAppointments
        .filter(a => a.doctor_id === user.id)
        .map(a => ({
          ...a,
          patientName: patientMap[a.patient_id] || "Unknown",
        }));

      setAppointments(doctorAppointments);
    } catch (err) {
      console.error("Error fetching appointments:", err);
    }
    setLoadingAppointments(false);
  };

  useEffect(() => {
    fetchPatients();
    fetchAppointments();
  }, []);

  // Handle status change
  const handleStatusChange = async (appointmentId, newStatus) => {
    try {
      await updateAppointmentStatus(appointmentId, newStatus);
      fetchAppointments(); // refresh table
    } catch (err) {
      console.error("Error updating appointment status:", err);
    }
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <div className="p-4">
          <h1 className="text-2xl font-bold mb-4">Doctor Dashboard</h1>

          <h2 className="text-xl font-semibold mt-4 mb-2">Assigned Patients</h2>
          {loadingPatients ? (
            <p>Loading patients...</p>
          ) : patients.length === 0 ? (
            <p>No patients assigned.</p>
          ) : (
            <table className="w-full border">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th>Contact</th>
                </tr>
              </thead>
              <tbody>
                {patients.map(p => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{p.name}</td>
                    <td>{p.age}</td>
                    <td>{p.gender}</td>
                    <td>{p.contact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <h2 className="text-xl font-semibold mt-6 mb-2">Appointments</h2>
          {loadingAppointments ? (
            <p>Loading appointments...</p>
          ) : appointments.length === 0 ? (
            <p>No appointments scheduled.</p>
          ) : (
            <table className="w-full border">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Patient</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map(a => (
                  <tr key={a.id}>
                    <td>{a.id}</td>
                    <td>{a.patientName}</td> {/* show patient name */}
                    <td>{a.appointment_date}</td>
                    <td>{a.appointment_time}</td>
                    <td>
                      <select
                        value={a.status}
                        onChange={e => handleStatusChange(a.id, e.target.value)}
                        className="border px-2 py-1 rounded"
                      >
                        <option value="Scheduled">Scheduled</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default DoctorDashboard;
