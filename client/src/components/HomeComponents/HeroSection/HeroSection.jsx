import { FaCircleCheck, FaArrowRight } from "react-icons/fa6";
import { WiStars } from "react-icons/wi";
import Button from "../../GlobalComponents/Button/Button";
import heroImage from "../../../assets/images/herosectionImage.png";
import "./HeroSection.css";

function HeroSection() {
  return (
    <section className="hero-section pt-5 d-flex align-items-center">
      <div className="container py-lg-4">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <span className="hero-badge badge rounded-pill px-3 py-2 mb-4">
              <WiStars className="me-1" size={20} />
              Next-Gen Health Intelligence
            </span>

            <h1 className="hero-title display-4 fw-bold mb-4">
              AI Health Assistant
            </h1>

            <p className="hero-text lead text-muted mb-4">
              Experience the future of wellness with Habit Mood. Our advanced
              analytics help you track habits, understand your mood patterns,
              and turn daily data into clear, actionable insights.
            </p>

            <div className="d-flex flex-wrap gap-3 mb-4 hero-actions justify-content-center justify-content-lg-start">
              <Button
                to="/dashboard"
                variant="primary"
                icon={<FaArrowRight size={14} />}
              >
                Go to Dashboard
              </Button>
              <Button to="/analysis" variant="outline">
                View Analysis
              </Button>
            </div>

            <div className="d-flex flex-wrap gap-3 hero-points">
              <div className="d-flex align-items-center gap-2 text-muted small">
                <FaCircleCheck className="text-success" />
                Mood tracking
              </div>
              <div className="d-flex align-items-center gap-2 text-muted small">
                <FaCircleCheck className="text-success" />
                Habit insights
              </div>
              <div className="d-flex align-items-center gap-2 text-muted small">
                <FaCircleCheck className="text-success" />
                Smart reminders
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="hero-image-shell position-relative mx-auto">
              <img
                src={heroImage}
                alt="AI wellness dashboard"
                className="img-fluid hero-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
