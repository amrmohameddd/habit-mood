import "./ProfileCard.css";
import ProfileImage from "../../GlobalComponents/ProfileImage/ProfileImage";
import { Link } from "react-router-dom";
import { FiEdit } from "react-icons/fi";

function ProfileCard({ user }) {
  const name = user?.name || "Guest User";

  const age = user?.age || "N/A";
  const height = user?.height || "N/A";
  const weight = user?.weight || "N/A";

  return (
    <div className="card h-100 w-100 p-3 shadow-sm profile-card border-0">
      {/* =========== HEADER ============ */}
      <div className="profile-card__header d-flex justify-content-between align-items-start">
        <h5 className="mb-0">User Profile</h5>
        <Link
          to="/profile/edit"
          className="text-primary profile-card__edit d-flex align-items-center gap-1"
        >
          <FiEdit /> <span className="d-none d-md-inline">Edit</span>
        </Link>
      </div>
      {/* =============== AVATAR & INFO ============ */}
      <div className="d-flex align-items-center gap-3 mt-3">
        <div className="profile-card__avatar">
          <ProfileImage src={user?.profileImage?.url} alt={name} />
        </div>
        <div>
          <h6 className="mb-1 profile-card__name">{name}</h6>
          <small className="text-muted profile-card__sub">
            {user?.email || ""}
          </small>
        </div>
      </div>
      {/* =============== BADGES ============ */}
      <div className="profile-badges d-flex gap-3 mt-4 w-100">
        <div className="profile-badge flex-fill text-center p-3">
          <small className="text-muted d-block">AGE</small>
          <div className="fw-semibold">{age}</div>
        </div>

        <div className="profile-badge flex-fill text-center p-3">
          <small className="text-muted d-block">HEIGHT</small>
          <div className="fw-semibold">{height} cm</div>
        </div>

        <div className="profile-badge flex-fill text-center p-3">
          <small className="text-muted d-block">WEIGHT</small>
          <div className="fw-semibold">{weight} kg</div>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
