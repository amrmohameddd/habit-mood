import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Logo from "../../components/GlobalComponents/Logo/Logo";

function LoginForm({ loading, error, onSubmit }) {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  return (
    <>
      <div className="mb-4 text-center">
        <Logo fontsize="fs-1" />
      </div>
      <h3 className="fw-bold mb-2 text-center fs-2">Welcome back</h3>
      <p className="text-secondary mb-4 text-center">
        Sign in to continue your journey.
      </p>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="mb-3">
          <label htmlFor="email" className="form-label fw-semibold fs-5">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            className={`form-control login-input ${errors.email ? "is-invalid" : ""}`}
            placeholder="name@example.com"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address",
              },
            })}
          />
          <div className="invalid-feedback">{errors.email?.message}</div>
        </div>

        <div className="mb-4">
          <label htmlFor="password" className="form-label fw-semibold fs-5">
            Password
          </label>
          <div className="input-group login-password-group">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              className={`form-control login-input ${errors.password ? "is-invalid" : ""}`}
              placeholder="Enter your password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
            />
            <button
              type="button"
              className="btn btn-outline-secondary login-password-toggle"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <FaEyeSlash size={15} /> : <FaEye size={15} />}
            </button>
          </div>
          {errors.password && (
            <div className="text-danger small mt-2">
              {errors.password.message}
            </div>
          )}
        </div>

        <button
          type="submit"
          className="btn btn-primary w-100 mb-3 login-submit-btn"
          disabled={loading}
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <p className="text-center text-secondary mb-0 fs-5">
        Don&apos;t have an account?{" "}
        <Link to="/register" className="fw-semibold">
          Register now
        </Link>
      </p>
    </>
  );
}

export default LoginForm;
