import { FaArrowRight } from "react-icons/fa6";
import Button from "../../GlobalComponents/Button/Button";
import "./CTASection.css";

function CTASection() {
  return (
    <section className="cta-section py-5">
      <div className="container py-lg-2">
        <div className="cta-panel text-center text-white mx-auto p-4 p-md-5 position-relative overflow-hidden">
          <h2 className="cta-title fw-bold mb-3">
            Ready to Take Control of Your Health?
          </h2>

          <p className="cta-text text-white-50 mx-auto mb-4">
            Start tracking your habits and mood with Habit Mood to turn daily
            routines into clear progress.
          </p>

          <Button
            to="/dashboard"
            variant="light"
            icon={<FaArrowRight size={14} />}
          >
            Get Started Now
          </Button>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
