import { useNavigate } from "react-router-dom";
import RegisterForm from "./RegisterForm";
import Logo from "../../components/GlobalComponents/Logo/Logo";
import { useAuth } from "../../store/hooks";
import "./Register.css";

function Register() {
  const navigate = useNavigate();
  const { register, logout, loading, error } = useAuth();

  const onSubmit = async (data) => {
    const registerResult = await register({
      name: data.name,
      email: data.email,
      password: data.password,
      age: parseInt(data.age),
      height: parseInt(data.height),
      weight: parseFloat(data.weight),
      goal: data.goal,
    });

    if (registerResult?.error) return;

    logout();
    navigate("/login");
  };

  return (
    <section className="register-page container-fluid py-5">
      <div className="row h-100 align-items-center justify-content-center">
        {/* Left Section - Logo & Content */}
        <div className="col-12 col-lg-5 d-flex flex-column justify-content-center align-items-center mb-5 mb-lg-0">
          <div className="register-hero text-center">
            <div className="mb-4">
              <Logo fontsize="fs-1" />
            </div>
            <h1 className="register-hero-title mb-3">
              Your journey to wellness starts here.
            </h1>
            <p className="register-hero-text">
              Join thousands of users achieving sustainable health goals with
              AI-powered insights.
            </p>
          </div>
        </div>

        {/* Right Section - Form */}
        <div className="col-12 col-lg-5">
          <div className="register-shell bg-white shadow rounded-4 p-4 p-md-5">
            <RegisterForm loading={loading} error={error} onSubmit={onSubmit} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Register;
