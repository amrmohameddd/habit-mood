import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LoginForm from "./LoginForm";
import { useAuth } from "../../store/hooks";
import "./Login.css";
import Toast from "../../components/GlobalComponents/Toast/Toast";

function Login() {
  const navigate = useNavigate();
  const { login, getProfile, loading, error, isAuthenticated } = useAuth();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (isAuthenticated && token) {
      // Fetch full profile to ensure profileImage is loaded before redirect
      getProfile();
      const timer = setTimeout(() => navigate("/"), 200);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, navigate, getProfile]);

  const onSubmit = async (data) => {
    await login(data.email, data.password);
  };

  return (
    <section className="login-page container-fluid py-5 center">
      <div className="row justify-content-center w-100">
        <div className="col-12 col-md-10 col-lg-7 col-xl-6">
          <div className="login-shell bg-white shadow rounded-4 p-4 p-md-5">
            <LoginForm loading={loading} error={error} onSubmit={onSubmit} />
          </div>
        </div>
      </div>
      {isAuthenticated && (
        <Toast
          message={"Login successful! Redirecting..."}
          type="success"
          onClose={() => {}}
        />
      )}
    </section>
  );
}

export default Login;
