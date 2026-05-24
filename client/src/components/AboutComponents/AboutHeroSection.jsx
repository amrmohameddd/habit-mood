import aboutImage from "../../assets/images/unnamed (2).png";
import "./AboutSection.css";

function AboutHeroSection() {
  return (
    <section className="about-section py-5">
      <div className="container py-lg-4">
        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-lg-6">
            <span className="badge rounded-pill about-badge px-3 py-2 mb-4">
              About Habit Mood
            </span>

            <h1 className="display-5 fw-bold mb-3 text-primary-emphasis">
              Building a smarter way to understand your health.
            </h1>

            <p className="lead text-muted mb-4 about-copy">
              Habit Mood helps people track habits, understand mood patterns,
              and turn everyday data into clear health insights.
            </p>

            <div className="row g-3">
              <div className="col-sm-6">
                <div className="about-mini-card h-100 p-3 p-md-4">
                  <h2 className="h6 fw-semibold mb-2">Our mission</h2>
                  <p className="small text-muted mb-0">
                    Make personal health tracking simple, useful, and less
                    overwhelming.
                  </p>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="about-mini-card h-100 p-3 p-md-4">
                  <h2 className="h6 fw-semibold mb-2">Our focus</h2>
                  <p className="small text-muted mb-0">
                    Clear insights, clean design, and better daily decision
                    making.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="about-image-shell mx-auto">
              <img
                src={aboutImage}
                alt="Habit Mood analytics"
                className="img-fluid about-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutHeroSection;
