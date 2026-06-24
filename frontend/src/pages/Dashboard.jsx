import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="dashboard-container">

      <nav className="navbar">
        <div className="logo">CareerAI 🚀</div>

        <div className="nav-links">
          <Link to="/dashboard">Home</Link>
          <Link to="/roadmap">Roadmap</Link>
        </div>
      </nav>

      <section className="hero">
        <h1>Build Your Dream Career</h1>

        <p>
          Generate AI-powered career roadmaps,
          learn in-demand skills and achieve
          your professional goals.
        </p>

        <Link to="/roadmap">
          <button className="primary-btn">
            Generate Roadmap
          </button>
        </Link>
      </section>

      <section className="stats">

        <div className="stat-card">
          <h2>20+</h2>
          <p>Career Domains</p>
        </div>

        <div className="stat-card">
          <h2>100+</h2>
          <p>Skills Covered</p>
        </div>

        <div className="stat-card">
          <h2>500+</h2>
          <p>Roadmaps Generated</p>
        </div>

      </section>

      <section className="features">

        <div className="feature-card">
          <h3>🎯 Career Guidance</h3>
          <p>
            Personalized recommendations for
            your dream career.
          </p>
        </div>

        <div className="feature-card">
          <h3>📚 Learning Path</h3>
          <p>
            Step-by-step roadmap to learn
            required skills.
          </p>
        </div>

        <div className="feature-card">
          <h3>💼 Job Readiness</h3>
          <p>
            Prepare for internships and
            full-time opportunities.
          </p>
        </div>

      </section>

    </div>
  );
}

export default Dashboard;