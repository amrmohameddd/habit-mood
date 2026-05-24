import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FiLogOut, FiUser, FiEdit3, FiClock } from "react-icons/fi";

import ProfileImage from "../../GlobalComponents/ProfileImage/ProfileImage";
import { useAuth } from "../../../store/hooks";
import "./ProfileMenu.css";

function ProfileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const avatarSrc = user?.profileImage?.url || null;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate("/login");
  };

  return (
    <div className="position-relative" ref={menuRef}>
      <button
        type="button"
        className="profile-menu-trigger btn p-0 border-0 bg-transparent"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
      >
        <ProfileImage src={avatarSrc} alt="User profile" />
      </button>

      {isOpen && (
        <div className="profile-menu dropdown-menu show shadow border-0 p-2">
          <div className="px-3 py-2 border-bottom mb-2">
            <p className="mb-0 fw-semibold text-dark fs-4">
              {user?.name || "User"}
            </p>
            <small className="text-muted fs-6">{user?.email}</small>
          </div>

          <NavLink
            to="/profile"
            end
            className={() =>
              `dropdown-item d-flex align-items-center gap-2 rounded py-2`
            }
            onClick={() => setIsOpen(false)}
          >
            <FiUser />
            <span>Profile</span>
          </NavLink>

          <NavLink
            to="/profile/edit"
            end
            className={() =>
              `dropdown-item d-flex align-items-center gap-2 rounded py-2`
            }
            onClick={() => setIsOpen(false)}
          >
            <FiEdit3 />
            <span>Edit Profile</span>
          </NavLink>

          <NavLink
            to="/analysis-history"
            end
            className={() =>
              `dropdown-item d-flex align-items-center gap-2 rounded py-2`
            }
            onClick={() => setIsOpen(false)}
          >
            <FiClock />
            <span>Analysis History</span>
          </NavLink>

          <button
            type="button"
            className="dropdown-item d-flex align-items-center gap-2 rounded py-2 text-danger"
            onClick={handleLogout}
          >
            <FiLogOut />
            <span>Logout</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default ProfileMenu;
