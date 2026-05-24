import "./ProtectedLayout.css";
import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Toast from "../GlobalComponents/Toast/Toast";
import { useAuth } from "../../store/hooks";

function ProtectedLayout() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      const timer = setTimeout(() => {
        navigate("/login");
      }, 1200);

      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, navigate]);

  if (isAuthenticated) return <Outlet />;

  return (
    <>
      <Toast
        message={"must be logged in to access this page"}
        type="error"
        onClose={() => {}}
      />
    </>
  );
}

export default ProtectedLayout;
