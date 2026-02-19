import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function AdminRoute() {
  const { role } = useContext(AuthContext);

  if (role !== "ADMIN") {
    return <Navigate to="/" />;
  }

  return <Outlet />;
}

