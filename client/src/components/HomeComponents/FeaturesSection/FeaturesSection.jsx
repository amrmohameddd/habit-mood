import { FaBrain, FaBolt, FaUserDoctor, FaShieldHalved } from "react-icons/fa6";
import featureImage from "../../../assets/images/unnamed (1).png";
import "./FeaturesSection.css";

function FeaturesSection() {
  return (
    <section className="features-section py-5">
      <div className="container py-lg-3">
        <div className="text-center mb-5">
          <h2 className="features-title mb-3">The Future of Personal Health</h2>
          <p className="features-subtitle text-muted mx-auto mb-0">
            Precision engineering meets behavioral science to give you clearer
            health insights with less effort.
          </p>
        </div>

        <div className="row g-3 align-items-stretch">
          {/* ============== Main Feature ============== */}
          <div className="col-lg-8">
            <div className="feature-card feature-card--large h-100 p-4">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-stretch gap-4 gap-md-5 h-100">
                <div className="feature-copy flex-grow-1">
                  <div className="feature-icon mb-4 feature-icon--xl">
                    <FaBrain />
                  </div>
                  <h3 className="h4 fw-semibold mb-3">AI-Driven Insights</h3>
                  <p className="text-muted mb-3">
                    Our analytics help you spot patterns faster and turn daily
                    habits into measurable progress.
                  </p>

                  <ul className="list-unstyled small text-muted mb-0 feature-list">
                    <li className="mb-2">Long-term trend forecasting</li>
                    <li>Pattern recognition across habits</li>
                  </ul>
                </div>

                <div className="feature-image-shell flex-shrink-0 mx-auto mx-md-0 ms-md-auto">
                  <img
                    src={featureImage}
                    alt="Health analytics dashboard"
                    className="img-fluid feature-image"
                  />
                </div>
              </div>
            </div>
          </div>
          {/* =============== Secondary Features ============== */}
          <div className="col-lg-4">
            <div className="feature-card h-100 p-4 d-flex flex-column align-items-start">
              <div className="feature-icon feature-icon--green mb-4 feature-icon--xl">
                <FaBolt />
              </div>
              <div>
                <h3 className="h4 fw-semibold mb-3">Real-time Tracking</h3>
                <p className="text-muted mb-0">
                  Sync activity and mood data instantly for a live view of your
                  progress.
                </p>
              </div>
            </div>
          </div>

          {/* ============== Tertiary Features ============== */}
          <div className="col-lg-4">
            <div className="feature-card h-100 p-4 d-flex flex-column align-items-start">
              <div className="feature-icon feature-icon--blue mb-4 feature-icon--xl">
                <FaUserDoctor />
              </div>
              <h3 className="h4 fw-semibold mb-3">Personalized Coaching</h3>
              <p className="text-muted mb-0">
                Get tailored recommendations from an AI that learns your routine
                and adapts over time.
              </p>
            </div>
          </div>
          {/* ============= Security Feature ============== */}
          <div className="col-lg-8">
            <div className="feature-card h-100 p-4 d-flex flex-column align-items-start">
              <div className="feature-icon feature-icon--shield mb-4 feature-icon--xl flex-shrink-0">
                <FaShieldHalved />
              </div>

              <h3 className="h4 fw-semibold mb-2">Medical-Grade Security</h3>
              <p className="text-muted mb-0">
                Your health data stays protected with secure storage and
                privacy-first design.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
