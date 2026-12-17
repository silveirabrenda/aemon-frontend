import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthProvider";

export const PrivateRoute = () => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
}

