import "./NavbarLinks.css";
import { NavLink } from "react-router-dom";
import { FiWifiOff } from "react-icons/fi";
function NavbarLinks({ toggelMenu }) {
  return (
    <ul
      className={`navbar-links d-flex align-items-center gap-4 ${toggelMenu ? "active" : ""}`}
    >
      <li className="navbar-item">
        <NavLink className="nav-link" to="/">
          Home
        </NavLink>
      </li>
      <li className="navbar-item">
        <NavLink className="nav-link" to="/about">
          About
        </NavLink>
      </li>
      <li className="navbar-item">
        <NavLink className="nav-link" to="/analysis">
          Analysis
        </NavLink>
      </li>
      <li className="navbar-item">
        <NavLink className="nav-link" to="/dashboard">
          Dashboard
        </NavLink>
      </li>
      <li className="navbar-item">
        <NavLink className="nav-link d-flex align-items-center gap-2" to="/sensor-dashboard">
          <FiWifiOff size={18} />
          <span className="d-none d-lg-inline">Sensors</span>
        </NavLink>
      </li>
    </ul>
  );
}

export default NavbarLinks;
