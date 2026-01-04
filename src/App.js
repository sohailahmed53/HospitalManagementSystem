import { Routes, Route } from "react-router-dom"; // just Routes
import { AuthProvider } from "./auth/AuthContext";
import PrivateRoute from "./routes/PrivateRoute";

import Login from "./pages/login/Login";
import Register from "./pages/register/Register";
import AdminDashboard from "./pages/admin/AdminDashboard";
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import PatientDashboard from "./pages/patient/PatientDashboard";

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Dashboard */}
        <Route element={<PrivateRoute allowedRoles={["ADMIN"]} />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>

        {/* Doctor Dashboard */}
        <Route element={<PrivateRoute allowedRoles={["DOCTOR"]} />}>
          <Route path="/doctor" element={<DoctorDashboard />} />
        </Route>

        {/* Patient Dashboard */}
        <Route element={<PrivateRoute allowedRoles={["PATIENT"]} />}>
          <Route path="/patient" element={<PatientDashboard />} />
        </Route>

        {/* Default Route */}
        <Route path="*" element={<Login />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
