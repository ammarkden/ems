import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Departments from "./pages/Departments";
import MainLayout from "./layout/MainLayout";
import Protected from "./utils/routes/Protected";
import RoleGuard from "./utils/routes/RoleGuard";
import Profile from "./pages/Profile";
import Users from "./pages/Users";

const queryClient = new QueryClient();

export default function App() {
  const token = localStorage.getItem("token");

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* redirect */}
          <Route
            path="/"
            element={
              token ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* login */}
          <Route path="/login" element={<Login />} />

          {/* protected layout */}
          <Route
            element={
              <Protected>
                <MainLayout />
              </Protected>
            }
          >
            <Route path="/profile" element={<Profile />} />

            <Route
              path="/dashboard"
              element={
                <RoleGuard allowedRoles={["ADMIN", "USER"]}>
                  <Dashboard />
                </RoleGuard>
              }
            />

            {/* ADMIN ONLY */}
            <Route
              path="/users"
              element={
                <RoleGuard allowedRoles={["ADMIN"]}>
                  <Users />
                </RoleGuard>
              }
            />

            {/* ADMIN + USER */}
            <Route
              path="/departments"
              element={
                <RoleGuard allowedRoles={["ADMIN", "USER"]}>
                  <Departments />
                </RoleGuard>
              }
            />

            <Route
              path="/employees"
              element={
                <RoleGuard allowedRoles={["ADMIN", "USER"]}>
                  <Employees />
                </RoleGuard>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}