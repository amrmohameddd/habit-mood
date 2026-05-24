import "./Stats.css";

function Stats() {
  return (
    <section className="home-stats py-4">
      <div className="container">
        <div className="row text-center align-items-center">
          <div className="col-6 col-md-3 py-3">
            <h2 className="mb-1 text-primary fw-bold">50k+</h2>
            <div className="small text-muted">Active Users</div>
          </div>

          <div className="col-6 col-md-3 py-3">
            <h2 className="mb-1 text-primary fw-bold">99.2%</h2>
            <div className="small text-muted">Analysis Accuracy</div>
          </div>

          <div className="col-6 col-md-3 py-3">
            <h2 className="mb-1 text-primary fw-bold">HIPAA</h2>
            <div className="small text-muted">Bank-Grade Privacy</div>
          </div>

          <div className="col-6 col-md-3 py-3">
            <h2 className="mb-1 text-primary fw-bold">24/7</h2>
            <div className="small text-muted">AI Monitoring</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Stats;
