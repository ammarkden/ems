import { Navigate } from "react-router-dom";

export default function RoleGuard({
  children,
  allowedRoles,
}: {
  children;
  allowedRoles: string[];
}) {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if (!user?.role) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}