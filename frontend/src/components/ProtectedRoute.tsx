import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { JSX } from "react/jsx-runtime";
interface Props {
  children: JSX.Element;
  adminOnly?: boolean;
}
export default function ProtectedRoute({ children, adminOnly = false }: Props) {
  const { user, loading } = useAuth();
  // 🔹 Wait for Firebase to check auth state
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-500 text-lg">
        Checking authentication...
      </div>
    );
  }

  // 🔹 No user logged in
  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  // 🔹 Restrict admin-only routes
  if (adminOnly && user.email !== "admin@shikayatseva.com") {
  return <Navigate to="/" replace />;
  }

  return children;
}
