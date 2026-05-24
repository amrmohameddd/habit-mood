import { teamData } from "../../data/teamData";
import "./AboutSection.css";

function AboutTeamSection() {
  return (
    <section className="py-5">
      <div className="container py-lg-2">
        <div className="text-center mb-4 mb-lg-5">
          <h2 className="section-title mb-3">Meet the team</h2>
          <p className="section-subtitle text-muted mx-auto mb-0">
            A small team focused on product clarity, health insights, and clean
            implementation.
          </p>
        </div>

        <div className="row g-3 justify-content-center">
          {teamData.map((member) => (
            <div className="col-sm-6 col-lg-3" key={member.name}>
              <div className="about-team-card h-100 p-3 p-lg-4 d-flex flex-column text-center">
                <div className="about-team-image-shell mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="about-team-image"
                  />
                </div>

                <div className="flex-grow-1">
                  <h3 className="h5 fw-semibold mb-1">{member.name}</h3>
                  <div className="small text-primary mb-3">{member.role}</div>
                  <p className="small text-muted mb-0">{member.bio}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutTeamSection;
