import { Outlet } from "react-router-dom";
import { AuthProvider } from "./components/AuthProvider";

export default function AuthLayout() {
  return (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  );
}
