import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {
  const token = localStorage.getItem("access_token");

  // If there is no token, block access and redirect them to the login page immediately
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // If a token exists, render the private child page normally
  return <Outlet />;
}

export default ProtectedRoute;