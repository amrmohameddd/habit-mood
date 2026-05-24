import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { FiArrowLeft, FiLock } from "react-icons/fi";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { updatePassword } from "../../../store/slices";
import Toast from "../../../components/GlobalComponents/Toast/Toast";
import "./ChangePassword.css";

function ChangePassword() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { profileUpdating, error } = useSelector((state) => state.auth);
  const [passwordVisibility, setPasswordVisibility] = useState({
    oldPassword: false,
    newPassword: false,
    confirmPassword: false,
  });
  const [showToast, setShowToast] = useState(false);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    mode: "onBlur",
  });

  const getNewPassword = () => getValues("newPassword");
  const getOldPassword = () => getValues("oldPassword");

  const togglePasswordVisibility = (fieldName) => {
    setPasswordVisibility((current) => ({
      ...current,
      [fieldName]: !current[fieldName],
    }));
  };

  const onSubmit = async (formData) => {
    try {
      await dispatch(
        updatePassword({
          oldPassword: formData.oldPassword,
          newPassword: formData.newPassword,
        }),
      ).unwrap();

      // show success toast briefly, then navigate back to profile
      setShowToast(true);
      setTimeout(() => navigate("/profile"), 1400);
    } catch {
      // Error is handled by Redux and displayed via the error state
    }
  };

  return (
    <section className="change-password-page container py-4 py-lg-5">
      <div className="row justify-content-center g-4">
        <div className="col-12 col-sm-10 col-md-8 col-lg-6">
          <div className="card border-1 shadow-sm overflow-hidden rounded-4">
            {/* =========== Edit Profile Header Start ============== */}
            <div className="card-header px-4 px-md-5 py-4 py-md-5 bg-light border-0">
              <Link
                to="/profile"
                className="change-password-back text-decoration-none d-inline-flex align-items-center gap-2 mb-3"
              >
                <FiArrowLeft />
                Back to profile
              </Link>

              <div className="d-flex align-items-center gap-3 mb-2">
                <div
                  className="change-password-icon d-flex align-items-center justify-content-center rounded-circle"
                  style={{
                    width: "40px",
                    height: "40px",
                    backgroundColor: "var(--info-light)",
                    color: "var(--info-color)",
                  }}
                >
                  <FiLock />
                </div>
                <h1 className="mb-0">Change Password</h1>
              </div>
              <p className="text-muted mb-0">
                Update your password to keep your account secure
              </p>
            </div>
            {/* ============ Edit Profile Header End ============== */}

            {/* ============ Edit Profile Form Start ============== */}
            <div className="card-body p-4 p-md-5">
              {/* -------------------- Error Alert ------------------ */}
              {error && (
                <div className="alert alert-danger mb-4" role="alert">
                  <strong>Error!</strong> {error}
                </div>
              )}

              {showToast && (
                <Toast
                  message={"Password updated successfully"}
                  type="success"
                  onClose={() => setShowToast(false)}
                />
              )}
              {/* ============= Form =============== */}
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="d-flex flex-column gap-3"
              >
                {/* -------------------- Current Password ------------------  */}
                <div>
                  <label className="form-label">Current Password</label>
                  <div className="input-group change-password-password-group">
                    <input
                      type={
                        passwordVisibility.oldPassword ? "text" : "password"
                      }
                      {...register("oldPassword", {
                        required: "Current password is required",
                      })}
                      className={`form-control form-control-lg ${
                        errors.oldPassword ? "is-invalid" : ""
                      }`}
                      placeholder="Enter your current password"
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary change-password-password-toggle"
                      onClick={() => togglePasswordVisibility("oldPassword")}
                    >
                      {passwordVisibility.oldPassword ? (
                        <FaEyeSlash size={15} />
                      ) : (
                        <FaEye size={15} />
                      )}
                    </button>
                  </div>
                  {errors.oldPassword && (
                    <div className="invalid-feedback d-block fs-5">
                      {errors.oldPassword.message}
                    </div>
                  )}
                </div>
                {/* -------------------- New Password ------------------ */}
                <div>
                  <label className="form-label">New Password</label>
                  <div className="input-group change-password-password-group">
                    <input
                      type={
                        passwordVisibility.newPassword ? "text" : "password"
                      }
                      {...register("newPassword", {
                        required: "New password is required",
                        minLength: {
                          value: 6,
                          message: "New password must be at least 6 characters",
                        },
                        validate: (value) =>
                          value !== getOldPassword() ||
                          "New password must be different from current password",
                      })}
                      className={`form-control form-control-lg ${
                        errors.newPassword ? "is-invalid" : ""
                      }`}
                      placeholder="Enter your new password"
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary change-password-password-toggle"
                      onClick={() => togglePasswordVisibility("newPassword")}
                    >
                      {passwordVisibility.newPassword ? (
                        <FaEyeSlash size={15} />
                      ) : (
                        <FaEye size={15} />
                      )}
                    </button>
                  </div>
                  {errors.newPassword && (
                    <div className="invalid-feedback d-block">
                      {errors.newPassword.message}
                    </div>
                  )}
                  <small className="text-muted d-block mt-1">
                    At least 6 characters
                  </small>
                </div>
                {/* ------------------- Confirm New Password ------------------  */}
                <div>
                  <label className="form-label">Confirm New Password</label>
                  <div className="input-group change-password-password-group">
                    <input
                      type={
                        passwordVisibility.confirmPassword ? "text" : "password"
                      }
                      {...register("confirmPassword", {
                        required: "Please confirm your new password",
                        minLength: {
                          value: 6,
                          message: "Password must be at least 6 characters",
                        },
                        validate: (value) =>
                          value === getNewPassword() ||
                          "Passwords do not match",
                      })}
                      className={`form-control form-control-lg ${
                        errors.confirmPassword ? "is-invalid" : ""
                      }`}
                      placeholder="Confirm your new password"
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary change-password-password-toggle"
                      onClick={() =>
                        togglePasswordVisibility("confirmPassword")
                      }
                    >
                      {passwordVisibility.confirmPassword ? (
                        <FaEyeSlash size={15} />
                      ) : (
                        <FaEye size={15} />
                      )}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <div className="invalid-feedback d-block">
                      {errors.confirmPassword.message}
                    </div>
                  )}
                </div>
                {/* ------------------- Update Password Button ------------------  */}
                <div className="d-flex gap-3 justify-content-end pt-3">
                  <Link
                    to="/profile"
                    className="btn btn-outline-secondary px-4 py-2 fs-5"
                  >
                    Cancel
                  </Link>
                  <button
                    type="submit"
                    className="btn btn-primary px-4 py-2 fs-5"
                    disabled={profileUpdating}
                  >
                    {profileUpdating ? "Updating..." : "Update Password"}
                  </button>
                </div>
              </form>
            </div>
            {/* ============ Edit Profile Form End ==============  */}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ChangePassword;
