import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./RegisterForm.css";
import { GOAL_OPTIONS } from "../../data/goalOptions";

function RegisterForm({ loading, error, onSubmit }) {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      age: "",
      height: "",
      weight: "",
      goal: "",
    },
  });

  return (
    <>
      <h3 className="fw-bold mb-2 register-form-title">Create Account</h3>
      <p className="text-secondary mb-4 register-form-subtitle">
        Fill in your health profile to get personalized insights.
      </p>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* =============== Name & Email Row ============== */}
        <div className="row g-3 mb-3">
          <div className="col-12 col-md-6">
            <label htmlFor="name" className="form-label fw-semibold fs-5">
              Name
            </label>
            <input
              id="name"
              type="text"
              className={`form-control register-input ${errors.name ? "is-invalid" : ""}`}
              placeholder="John Doe"
              {...register("name", {
                required: "Name is required",
                minLength: {
                  value: 3,
                  message: "Name must be at least 3 characters",
                },
              })}
            />
            <div className="invalid-feedback">{errors.name?.message}</div>
          </div>

          <div className="col-12 col-md-6">
            <label htmlFor="email" className="form-label fw-semibold fs-5">
              Email
            </label>
            <input
              id="email"
              type="email"
              className={`form-control register-input ${errors.email ? "is-invalid" : ""}`}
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
        </div>

        {/* ================= Password ================== */}
        <div className="mb-3">
          <label htmlFor="password" className="form-label fw-semibold fs-5">
            Password
          </label>
          <div className="input-group register-password-group">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              className={`form-control register-input ${errors.password ? "is-invalid" : ""}`}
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
              className="btn btn-outline-secondary"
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

        {/* ============== Age, Height, Weight Row ============= */}
        <div className="row g-3 mb-3">
          {/* ---------------- Age ---------------- */}
          <div className="col-4">
            <label htmlFor="age" className="form-label fw-semibold fs-5">
              Age
            </label>
            <input
              id="age"
              type="number"
              className={`form-control register-input ${errors.age ? "is-invalid" : ""}`}
              placeholder="25"
              min="1"
              max="120"
              {...register("age", {
                required: "Age is required",
                min: { value: 1, message: "Age must be at least 1" },
                max: { value: 120, message: "Age must be less than 120" },
              })}
            />
            <div className="invalid-feedback">{errors.age?.message}</div>
          </div>

          {/* --------------- Height ---------------- */}
          <div className="col-4">
            <label htmlFor="height" className="form-label fw-semibold fs-5">
              Height (CM)
            </label>
            <input
              id="height"
              type="number"
              className={`form-control register-input ${errors.height ? "is-invalid" : ""}`}
              placeholder="180"
              min="50"
              max="250"
              {...register("height", {
                required: "Height is required",
                min: { value: 50, message: "Height must be at least 50 cm" },
                max: { value: 250, message: "Height must be less than 250 cm" },
              })}
            />
            <div className="invalid-feedback">{errors.height?.message}</div>
          </div>

          {/* --------------- Weight ---------------- */}
          <div className="col-4">
            <label htmlFor="weight" className="form-label fw-semibold fs-5">
              Weight (KG)
            </label>
            <input
              id="weight"
              type="number"
              className={`form-control register-input ${errors.weight ? "is-invalid" : ""}`}
              placeholder="75"
              min="20"
              max="300"
              step="0.1"
              {...register("weight", {
                required: "Weight is required",
                min: { value: 20, message: "Weight must be at least 20 kg" },
                max: { value: 300, message: "Weight must be less than 300 kg" },
              })}
            />
            <div className="invalid-feedback">{errors.weight?.message}</div>
          </div>
        </div>

        {/* ================= Primary Health Goal ================= */}
        <div className="mb-4">
          <label htmlFor="goal" className="form-label fw-semibold fs-5">
            Primary Health Goal
          </label>
          <select
            id="goal"
            className={`form-select register-input ${errors.goal ? "is-invalid" : ""}`}
            {...register("goal", {
              required: "Please select a health goal",
            })}
          >
            <option value="">Select your goal</option>
            {GOAL_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <div className="invalid-feedback">{errors.goal?.message}</div>
        </div>

        {/* ================= Submit Button ================= */}
        <button
          type="submit"
          className="btn btn-primary w-100 mb-3 register-submit-btn fs-4"
          disabled={loading}
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>
      </form>

      <p className="text-center text-secondary mb-0 fs-5">
        Already have an account?{" "}
        <Link to="/login" className="fw-semibold">
          Sign In
        </Link>
      </p>
    </>
  );
}

export default RegisterForm;
