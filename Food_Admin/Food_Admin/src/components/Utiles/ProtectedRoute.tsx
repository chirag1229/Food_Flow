// ProtectedRoute.tsx
import { Navigate, Outlet } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

interface JwtPayload {
  exp?: number;
}

const ProtectedRoute = () => {
  const token = localStorage.getItem("token");

  if (!token) return <Navigate to="/signin" replace />;

  try {
    const decoded = jwtDecode<JwtPayload>(token);

    if (!decoded.exp || Date.now() >= decoded.exp * 1000) {
      localStorage.clear();
      return <Navigate to="/signin" replace />;
    }
  } catch {
    localStorage.clear();
    return <Navigate to="/signin" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
