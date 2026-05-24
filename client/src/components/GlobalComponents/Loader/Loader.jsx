import "./Loader.css";
function Loader({
  message = "Loading...",
  fullScreen = true,
  size = "5rem",
  className = "",
}) {
  return (
    <div
      className={`loader center flex-column ${fullScreen ? "min-vh-100" : "py-5"} ${className}`.trim()}
    >
      <div
        className="text-primary spinner-border mb-3"
        style={{ width: size, height: size, borderWidth: "0.3rem" }}
      ></div>
      <p>{message}</p>
    </div>
  );
}

export default Loader;
