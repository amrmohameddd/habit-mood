import "./ProfileImage.css";

function ProfileImage({ src, alt }) {
  const defaultSrc = "https://cdn-icons-png.magnific.com/512/6596/6596121.png";

  return (
    <div className="profile-image rounded-circle overflow-hidden">
      <img
        src={src || defaultSrc}
        alt={alt || "User Avatar"}
        className="img-fluid"
      />
    </div>
  );
}

export default ProfileImage;
