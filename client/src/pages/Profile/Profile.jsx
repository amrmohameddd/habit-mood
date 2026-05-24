import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  FiUser,
  FiActivity,
  FiSettings,
  FiEdit3,
  FiLock,
  FiCamera,
} from "react-icons/fi";
import ProfileImage from "../../components/GlobalComponents/ProfileImage/ProfileImage";
// import { getProfile } from "../../store/slices";
import "./Profile.css";
import { useAuth } from "../../store/hooks";
import Loader from "../../components/GlobalComponents/Loader/Loader";

function Profile() {
  // const dispatch = useDispatch();
  const { user, loading, error } = useSelector((state) => state.auth);
  const { getProfile } = useAuth();

  useEffect(() => {
    if (!user) {
      // dispatch(getProfile());
      getProfile();
    }
  }, [user, getProfile]);

  if (loading && !user) {
    return <Loader message={"Loading profile..."} />;
  }

  if (error && !user) {
    return (
      <section className="profile-page container py-4 py-lg-5">
        <div className="card border-0 shadow-sm p-4 p-md-5 text-center">
          <p className="mb-3 text-danger fw-semibold">{error}</p>
          <button
            type="button"
            className="btn btn-primary px-4"
            onClick={() => getProfile()}
          >
            Retry
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="profile-page container py-4 py-lg-5">
      <div className="row justify-content-center g-4">
        <div className="col-12 col-lg-8">
          {/* ============= Personal Information Section ============= */}
          <div className="card border-1 shadow-sm mb-3">
            <div className="card-body p-4 p-md-5">
              <div className="d-flex align-items-center gap-3 mb-4">
                <div
                  className="profile-section-icon center"
                  style={{ color: "var(--primary-color)" }}
                >
                  <FiUser size={24} />
                </div>
                <h2 className="mb-0">Personal Information</h2>
              </div>

              <div className="row align-items-center g-4">
                <div className="col-12 col-sm-auto">
                  <div className="profile-avatar-wrap position-relative mx-auto mx-sm-0">
                    <ProfileImage
                      src={user?.profileImage?.url || null}
                      alt={`${user?.name || "User"}`}
                    />
                    <Link
                      to="/profile/edit"
                      className="profile-avatar-badge btn btn-primary rounded-circle d-inline-flex align-items-center justify-content-center"
                      aria-label="Edit profile"
                    >
                      <FiCamera size={16} />
                    </Link>
                  </div>
                </div>

                <div className="col">
                  <div className="mb-3">
                    <label className="form-label small text-muted">
                      Full Name
                    </label>
                    <p className="mb-0 fw-500">{user?.name || "-"}</p>
                  </div>
                  <div>
                    <label className="form-label small text-muted">
                      Email Address
                    </label>
                    <p className="mb-0 fw-500">{user?.email || "-"}</p>
                  </div>
                </div>

                <div className="col-12 col-sm-auto">
                  <Link
                    to="/profile/edit"
                    className="btn btn-primary btn-sm fs-5"
                  >
                    <FiEdit3 size={16} className="me-2" />
                    Edit
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* ============= Physical Metrics Section ============= */}
          <div className="card border-1 shadow-sm mb-3">
            <div className="card-body p-4 p-md-5">
              <div className="d-flex align-items-center gap-3 mb-4">
                <div
                  className="profile-section-icon center"
                  style={{ color: "var(--secondary-color)" }}
                >
                  <FiActivity size={24} />
                </div>
                <h2 className="mb-0">Physical Metrics</h2>
              </div>

              <div className="row g-4">
                {/* ------------------ Age ---------------- */}
                <div className="col-12 col-sm-6">
                  <div className="profile-metric">
                    <span className="text-muted small">Age</span>
                    <p className="mb-0 fw-500">{user?.age || "-"} years</p>
                  </div>
                </div>
                {/* ------------------- Height ------------------ */}
                <div className="col-12 col-sm-6">
                  <div className="profile-metric">
                    <span className="text-muted small">Height (cm)</span>
                    <p className="mb-0 fw-500">{user?.height || "-"} cm</p>
                  </div>
                </div>
                {/* ------------------- Weight ------------------ */}
                <div className="col-12 col-sm-6">
                  <div className="profile-metric">
                    <span className="text-muted small">Weight (kg)</span>
                    <p className="mb-0 fw-500">{user?.weight || "-"} kg</p>
                  </div>
                </div>
                {/* ------------------- Goal ------------------ */}
                <div className="col-12 col-sm-6">
                  <div className="profile-metric">
                    <span className="text-muted small">
                      Primary Health Goal
                    </span>
                    <p className="mb-0 fw-500">{user?.goal || "-"}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ============= Account Settings Section ============= */}
          <div className="card border-1 shadow-sm">
            <div className="card-body p-4 p-md-5">
              <div className="d-flex align-items-center gap-3 mb-4">
                <div
                  className="profile-section-icon center"
                  style={{ color: "var(--info-color)" }}
                >
                  <FiSettings size={24} />
                </div>
                <h2 className="mb-0">Account Settings</h2>
              </div>

              <div className="row g-4">
                <div className="col-12">
                  <div className="d-flex justify-content-between align-items-center flex-wrap p-3 bg-light rounded">
                    <div>
                      <p className="mb-1 fw-500">Security & Password</p>
                      <p className="mb-3 small text-muted">
                        Update your login credentials and 2FA
                      </p>
                    </div>
                    <Link
                      to="/profile/change-password"
                      className="btn btn-outline-primary fs-5"
                    >
                      <FiLock size={16} className="me-2" />
                      Change
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Profile;
