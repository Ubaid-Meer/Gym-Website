import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("visitor"));

  if (user?.role !== "admin") {
    return <Navigate to="/" />;
  }

  return children;
}
