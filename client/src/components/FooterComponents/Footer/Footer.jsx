import { NavLink } from "react-router-dom";
import Logo from "../../GlobalComponents/Logo/Logo";
import "./Footer.css";
import { FaFacebook, FaLinkedin } from "react-icons/fa6";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-light border-top mt-5 py-5">
      <div className="container">
        <div className="row gy-4">
          {/* ============= Brand Column =============== */}
          <div className="col-lg-3 col-md-6">
            <Logo />
            <p className="text-muted small mt-2 lh-sm">
              Habit Mood is your companion for building positive habits and
              tracking your mood. Join us on a journey to a happier, healthier
              you!
            </p>
          </div>

          {/* ============= Quick Links =============== */}
          <div className="col-lg-2 col-md-6">
            <h4 className="fw-bold mb-3">Quick Links</h4>
            <ul className="list-unstyled">
              <li className="mb-2">
                <NavLink className="text-decoration-none text-muted" to="/">
                  Home
                </NavLink>
              </li>
              <li className="mb-2">
                <NavLink
                  className="text-decoration-none text-muted"
                  to="/about"
                >
                  About
                </NavLink>
              </li>
              <li className="mb-2">
                <NavLink
                  className="text-decoration-none text-muted"
                  to="/analysis"
                >
                  Analysis
                </NavLink>
              </li>
              <li className="mb-2">
                <NavLink
                  className="text-decoration-none text-muted"
                  to="/dashboard"
                >
                  Dashboard
                </NavLink>
              </li>
            </ul>
          </div>

          {/* ============= Contact =============== */}
          <div className="col-lg-3 col-md-6">
            <h4 className="fw-bold mb-3">Contact Us</h4>
            <p className="text-muted small mb-0">
              <a
                href="mailto:info@habitmood.com"
                className="text-decoration-none text-muted"
              >
                info@habitmood.com
              </a>
            </p>
          </div>

          {/* ============= Social Links =============== */}
          <div className="col-lg-2 col-md-6">
            <h4 className="fw-bold mb-3">Follow Us</h4>
            <div className="d-flex gap-3">
              <a
                href="https://facebook.com/habitmood"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted footer-social-link"
              >
                <FaFacebook size={20} />
              </a>
              <a
                href="https://linkedin.com/company/habitmood"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted footer-social-link"
              >
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* =============== Divider ============== */}
        <hr className="my-4" />

        {/* =============== Copyright ============== */}
        <div className="text-center">
          <p className="text-muted small mb-0">
            &copy; {currentYear} Habit Mood. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
