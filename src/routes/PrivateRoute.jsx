import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../auth/AuthContext"; // ✅ Correct path

function PrivateRoute({ allowedRoles }) {
  const { user } = useContext(AuthContext);

  if (!user) return <Navigate to="/login" />; // not logged in

  return allowedRoles.includes(user.role) ? <Outlet /> : <Navigate to="/login" />;
}

export default PrivateRoute;
