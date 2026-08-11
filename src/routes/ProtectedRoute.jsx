import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {
  const user = localStorage.getItem("user");

  // If user is not logged in, go to Login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // User is logged in
  return <Outlet />;
}

export default ProtectedRoute;