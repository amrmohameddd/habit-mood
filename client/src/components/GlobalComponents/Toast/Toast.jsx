import { useEffect } from "react";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import "./Toast.css";
const Toast = ({ message, type = "success", onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`toast-container-custom ${type}`}>
      <div className="toast-content">
        {type === "success" ? (
          <FaCheckCircle className="icon success" />
        ) : (
          <FaTimesCircle className="icon error" />
        )}

        <span>{message}</span>
      </div>
    </div>
  );
};

export default Toast;
