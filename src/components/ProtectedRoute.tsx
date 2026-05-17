import { Navigate } from "react-router-dom";
import { useAuth } from "@/store/auth";

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuth = useAuth((s) => s.isAuthenticated);
  if (!isAuth) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
};
