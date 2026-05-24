import { Link } from "react-router-dom";
import "./Button.css";

function Button({
  to,
  children,
  variant = "primary",
  icon,
  className = "",
  ...props
}) {
  const variantClassMap = {
    primary: "btn-primary",
    outline: "btn-outline-primary",
    light: "btn-light",
  };

  const variantClass = variantClassMap[variant] ?? variantClassMap.primary;

  return (
    <Link
      to={to}
      className={`btn btn-lg hero-btn d-inline-flex align-items-center justify-content-center gap-2 fs-4 ${variantClass} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {icon ? <span className="hero-btn__icon">{icon}</span> : null}
    </Link>
  );
}

export default Button;
