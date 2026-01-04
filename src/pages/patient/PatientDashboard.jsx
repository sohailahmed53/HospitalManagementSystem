// src/pages/patient/PatientDashboard.jsx
import React, { useEffect, useState, useContext } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { AuthContext } from "../../auth/AuthContext";
import { getAppointments } from "../../api/appointmentApi";
import { getPatients } from "../../api/patientApi";
import { getDoctors } from "../../api/doctorApi";

function PatientDashboard() {
  const { user } = useContext(AuthContext); // logged-in patient
  const [patientDetails, setPatientDetails] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch patient details
      const patients = await getPatients();
      const currentPatient = patients.find((p) => p.id === user.id);
      setPatientDetails(currentPatient);

      // Fetch doctors to map names
      const doctors = await getDoctors();
      const doctorsMap = {};
      doctors.forEach((d) => (doctorsMap[d.id] = d.name));

      // Fetch appointments for this patient
      const allAppointments = await getAppointments();
      const patientAppointments = allAppointments
        .filter((a) => a.patient_id === user.id)
        .map((a) => ({
          ...a,
          doctorName: doctorsMap[a.doctor_id] || "Unknown",
        }));

      setAppointments(patientAppointments);
    } catch (err) {
      console.error("Error fetching patient data:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <div className="p-4">
          <h1 className="text-2xl font-bold mb-4">Patient Dashboard</h1>

          <h2 className="text-xl font-semibold mt-4 mb-2">Your Details</h2>
          {loading ? (
            <p>Loading...</p>
          ) : patientDetails ? (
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
                <tr>
                  <td>{patientDetails.id}</td>
                  <td>{patientDetails.name}</td>
                  <td>{patientDetails.age}</td>
                  <td>{patientDetails.gender}</td>
                  <td>{patientDetails.contact}</td>
                </tr>
              </tbody>
            </table>
          ) : (
            <p>No patient details found.</p>
          )}

          <h2 className="text-xl font-semibold mt-6 mb-2">Appointment History</h2>
          {loading ? (
            <p>Loading appointments...</p>
          ) : appointments.length === 0 ? (
            <p>No appointments found.</p>
          ) : (
            <table className="w-full border">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Doctor</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((a) => (
                  <tr key={a.id}>
                    <td>{a.id}</td>
                    <td>{a.doctorName}</td>
                    <td>{a.appointment_date}</td>
                    <td>{a.appointment_time}</td>
                    <td>{a.status}</td>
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

export default PatientDashboard;
