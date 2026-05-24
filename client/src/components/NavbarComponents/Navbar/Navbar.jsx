import { NavLink } from "react-router-dom";
import "./Navbar.css";
import Logo from "../../GlobalComponents/Logo/Logo";
import { LuMenu } from "react-icons/lu";
import { useState } from "react";
import NavbarLinks from "../NavbarLinks/NavbarLinks";
import ProfileMenu from "../../ProfileComponents/ProfileMenu/ProfileMenu";
import { useAuth } from "../../../store/hooks";

function Navbar() {
  const [toggelMenu, setToggelMenu] = useState(false);
  const { isAuthenticated } = useAuth();
  return (
    <nav className="border-bottom sticky-top bg-white py-3">
      <div className="container d-flex align-items-center justify-content-between">
        {/* ============== Logo/Brand ================ */}
        <Logo />

        {/* ============= Navigation Links ============= */}
        <NavbarLinks toggelMenu={toggelMenu} />

        {/* =================== User Actions (Sign In, Avatar) ================ */}
        <div className="d-flex align-items-center gap-3 position-relative">
          {/* ======== Sign In Button ============= */}
          {!isAuthenticated && (
            <NavLink className="btn btn-outline-primary fs-5 px-3" to="/login">
              Sign In
            </NavLink>
          )}

          {/* ================= User Avatar/Profile ================ */}
          {isAuthenticated && <ProfileMenu />}
          {/* ============== Mobile Menu Toggle ============= */}
          <button
            className="navbar-toggler fs-1 center d-md-none"
            type="button"
            onClick={() => setToggelMenu(!toggelMenu)}
          >
            <LuMenu />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
