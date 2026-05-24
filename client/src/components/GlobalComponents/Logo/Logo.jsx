import { NavLink } from "react-router-dom";
import { FaBolt } from "react-icons/fa6";
import "./Logo.css";

function Logo({ fontsize = "fs-2" }) {
  return (
    <NavLink
      className={`logo d-inline-flex align-items-center gap-2 ${fontsize}`}
      to="/"
      aria-label="Habit Mood home"
    >
      <span className="logo-icon center" aria-hidden="true">
        <FaBolt />
      </span>
      <span className="logo-text fw-bold">Habit Mood</span>
    </NavLink>
  );
}

export default Logo;
