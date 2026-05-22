import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

const ProtectedRoute = ({
  children,
}: any) => {
  const { isLogin } = useAuthStore();

  if (!isLogin) {
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;