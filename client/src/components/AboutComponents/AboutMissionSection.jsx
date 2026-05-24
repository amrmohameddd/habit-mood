import { FaChartLine, FaHeartPulse, FaLock } from "react-icons/fa6";
import "./AboutSection.css";

function AboutMissionSection() {
  const items = [
    {
      icon: <FaChartLine />,
      title: "Data that makes sense",
      text: "We focus on practical insights instead of noisy dashboards.",
    },
    {
      icon: <FaHeartPulse />,
      title: "Health-first experience",
      text: "The UI is built to support better daily habits and awareness.",
    },
    {
      icon: <FaLock />,
      title: "Privacy-minded design",
      text: "Sensitive information stays protected with a security-first mindset.",
    },
  ];

  return (
    <section className="py-5">
      <div className="container">
        <div className="text-center mb-4 mb-lg-5">
          <h2 className="section-title mb-3">Why we built Habit Mood</h2>
          <p className="section-subtitle text-muted mx-auto mb-0">
            We wanted a simpler product for tracking wellness without turning it
            into a complicated research tool.
          </p>
        </div>

        <div className="row g-3">
          {items.map((item) => (
            <div className="col-md-4" key={item.title}>
              <div className="about-feature-card h-100 p-4">
                <div className="about-feature-icon mb-3">{item.icon}</div>
                <h3 className="h5 fw-semibold mb-2">{item.title}</h3>
                <p className="text-muted mb-0">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutMissionSection;
