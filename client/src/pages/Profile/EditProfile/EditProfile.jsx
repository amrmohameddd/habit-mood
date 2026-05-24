import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { FiCamera, FiArrowLeft } from "react-icons/fi";
import ProfileImage from "../../../components/GlobalComponents/ProfileImage/ProfileImage";
import { GOAL_OPTIONS } from "../../../data/goalOptions";
import {
  getProfile,
  updateProfile,
  uploadProfileImage,
} from "../../../store/slices";
import "./EditProfile.css";
import Loader from "../../../components/GlobalComponents/Loader/Loader";
import Toast from "../../../components/GlobalComponents/Toast/Toast";

function buildInitialFormData(user) {
  return {
    name: user?.name || "",
    email: user?.email || "",
    age: user?.age ?? "",
    weight: user?.weight ?? "",
    height: user?.height ?? "",
    goal: user?.goal || "",
  };
}

function EditProfile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const { user, loading, profileUpdating, error } = useSelector(
    (state) => state.auth,
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    defaultValues: buildInitialFormData(user),
    mode: "onBlur",
  });

  const [imageUploading, setImageUploading] = useState(false);

  useEffect(() => {
    if (!user) {
      dispatch(getProfile());
    } else {
      // Update form values when user data changes
      const initialData = buildInitialFormData(user);
      Object.entries(initialData).forEach(([key, value]) => {
        setValue(key, value);
      });
    }
  }, [dispatch, user, setValue]);

  const handleImagePick = async (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const imageData = new FormData();
    imageData.append("image", file);

    try {
      setImageUploading(true);
      await dispatch(uploadProfileImage(imageData)).unwrap();
    } catch (uploadError) {
      console.error(uploadError);
    } finally {
      setImageUploading(false);
      event.target.value = "";
    }
  };

  const onSubmit = async (formData) => {
    const payload = {
      ...formData,
      age: Number(formData.age),
      weight: Number(formData.weight),
      height: Number(formData.height),
    };

    try {
      await dispatch(updateProfile(payload)).unwrap();
      setShowToast(true);
      setTimeout(() => navigate("/profile"), 1400);
    } catch {
      // error handled via Redux `error` state
    }
  };

  const [showToast, setShowToast] = useState(false);

  if (loading && !user) {
    return <Loader message="Loading profile..." />;
  }

  return (
    <section className="edit-profile-page container py-4 py-lg-5">
      <div className="row justify-content-center g-4">
        <div className="col-12 col-xl-10">
          <div className="edit-profile-shell card border-1 shadow-sm overflow-hidden rounded-4">
            {/* ============ Edit Profile Header Start ============== */}
            <div className="edit-profile-header px-4 px-md-5 py-4 py-md-5">
              <Link
                to="/profile"
                className="edit-back-link text-decoration-none d-inline-flex align-items-center gap-2 mb-3"
              >
                <FiArrowLeft />
                Back to profile
              </Link>

              <div className="row align-items-center g-4">
                <div className="col-12 col-md-auto">
                  <div className="edit-avatar-wrap position-relative mx-auto mx-md-0">
                    <ProfileImage
                      src={user?.profileImage?.url || null}
                      alt={`${user?.name || "User"} profile`}
                    />
                    <button
                      type="button"
                      className="edit-avatar-button btn btn-primary rounded-circle center fs-3"
                      onClick={() => fileInputRef.current?.click()}
                      aria-label="Upload profile image"
                      disabled={imageUploading}
                    >
                      {imageUploading ? (
                        <span
                          className="spinner-border spinner-border-sm text-white"
                          role="status"
                          aria-hidden="true"
                        />
                      ) : (
                        <FiCamera />
                      )}
                    </button>
                    <input
                      id="profile-image-input"
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="d-none"
                      onChange={handleImagePick}
                    />
                  </div>
                </div>

                <div className="col">
                  <p className="edit-eyebrow mb-2">Update your information</p>
                  <h1 className="edit-title mb-2">Edit profile</h1>
                  <p className="edit-description mb-0">
                    Keep your personal data and profile image up to date.
                  </p>
                </div>
              </div>
            </div>
            {/* ============ Edit Profile Header End ============== */}

            {/* ============ Edit Profile Form Start ============== */}
            <div className="card-body p-4 p-md-5">
              {error && (
                <div
                  className="alert alert-danger alert-dismissible fade show mb-4"
                  role="alert"
                >
                  <strong>Error!</strong> {error}
                  <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="alert"
                    aria-label="Close"
                  />
                </div>
              )}

              {showToast && (
                <Toast
                  message={"Profile updated successfully"}
                  type="success"
                  onClose={() => setShowToast(false)}
                />
              )}

              {/* ================= Form ================= */}
              <form onSubmit={handleSubmit(onSubmit)} className="row g-4">
                {/* --------------- Name ----------------- */}
                <div className="col-12 col-md-6">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    {...register("name", {
                      required: "Name is required",
                      minLength: {
                        value: 2,
                        message: "Name must be at least 2 characters",
                      },
                    })}
                    className={`form-control form-control-lg ${errors.name ? "is-invalid" : ""}`}
                  />
                  {errors.name && (
                    <div className="invalid-feedback d-block">
                      {errors.name.message}
                    </div>
                  )}
                </div>

                {/* ----------------- Email ----------------- */}
                <div className="col-12 col-md-6">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^\S+@\S+\.\S+$/,
                        message: "Please provide a valid email",
                      },
                    })}
                    className={`form-control form-control-lg ${errors.email ? "is-invalid" : ""}`}
                    disabled
                    title="Email cannot be changed"
                  />
                  {errors.email && (
                    <div className="invalid-feedback d-block">
                      {errors.email.message}
                    </div>
                  )}
                  <small className="text-muted d-block mt-1">
                    Email cannot be changed for security reasons
                  </small>
                </div>

                {/* ----------------- Age ----------------- */}
                <div className="col-12 col-md-4">
                  <label className="form-label">Age</label>
                  <input
                    type="number"
                    {...register("age", {
                      required: "Age is required",
                      min: { value: 18, message: "Age must be at least 18" },
                      max: { value: 150, message: "Age must not exceed 150" },
                    })}
                    className={`form-control form-control-lg ${errors.age ? "is-invalid" : ""}`}
                  />
                  {errors.age && (
                    <div className="invalid-feedback d-block">
                      {errors.age.message}
                    </div>
                  )}
                </div>

                {/* ----------------- Weight ----------------- */}
                <div className="col-12 col-md-4">
                  <label className="form-label">Weight</label>
                  <input
                    type="number"
                    {...register("weight", {
                      required: "Weight is required",
                      min: {
                        value: 30,
                        message: "Weight must be at least 30 kg",
                      },
                      max: {
                        value: 500,
                        message: "Weight must not exceed 500 kg",
                      },
                    })}
                    className={`form-control form-control-lg ${errors.weight ? "is-invalid" : ""}`}
                  />
                  {errors.weight && (
                    <div className="invalid-feedback d-block">
                      {errors.weight.message}
                    </div>
                  )}
                </div>

                {/* ----------------- Height ----------------- */}
                <div className="col-12 col-md-4">
                  <label className="form-label">Height</label>
                  <input
                    type="number"
                    {...register("height", {
                      required: "Height is required",
                      min: {
                        value: 100,
                        message: "Height must be at least 100 cm",
                      },
                      max: {
                        value: 250,
                        message: "Height must not exceed 250 cm",
                      },
                    })}
                    className={`form-control form-control-lg ${errors.height ? "is-invalid" : ""}`}
                  />
                  {errors.height && (
                    <div className="invalid-feedback d-block">
                      {errors.height.message}
                    </div>
                  )}
                </div>

                {/* ----------------- Goal ----------------- */}
                <div className="col-12">
                  <label className="form-label">Goal</label>
                  <select
                    {...register("goal", {
                      required: "Goal is required",
                    })}
                    className={`form-select py-3 form-select-lg ${errors.goal ? "is-invalid" : ""}`}
                  >
                    <option value="">Select your goal</option>
                    {GOAL_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.goal && (
                    <div className="invalid-feedback d-block">
                      {errors.goal.message}
                    </div>
                  )}
                </div>

                {/* ===================== Action Buttons ===================== */}
                <div className="col-12 d-flex flex-column flex-sm-row gap-3 justify-content-between pt-2">
                  <Link
                    to="/profile/change-password"
                    className="btn btn-outline-secondary px-4 py-2"
                  >
                    Change Password
                  </Link>
                  <div className="d-flex gap-3 justify-content-end">
                    <Link
                      to="/profile"
                      className="btn btn-outline-secondary px-4 py-2"
                    >
                      Cancel
                    </Link>
                    <button
                      type="submit"
                      className="btn btn-primary px-4 py-2"
                      disabled={profileUpdating}
                    >
                      {profileUpdating ? "Saving..." : "Save changes"}
                    </button>
                  </div>
                </div>
              </form>
              {/* ================= Form End ================= */}
            </div>
            {/* ============ Edit Profile Form End ==============  */}
          </div>
        </div>
      </div>
    </section>
  );
}

export default EditProfile;
