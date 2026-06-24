import { useState } from "react";
import API from "../services/api";

function Roadmap() {
  const [career, setCareer] = useState("");
  const [roadmap, setRoadmap] = useState([]);

  const generateRoadmap = async () => {
    if (!career) {
      alert("Please select a career");
      return;
    }

    try {
      const response = await API.post(
        "/roadmaps/generate",
        { career }
      );

      setRoadmap(response.data.roadmap);
    } catch (error) {
      console.log(error);
      alert("Failed to generate roadmap");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>🚀 AI Career Roadmap Generator</h1>

        <div className="stats">
          <div className="stat-box">
            <h2>10+</h2>
            <p>Career Paths</p>
          </div>

          <div className="stat-box">
            <h2>50+</h2>
            <p>Skills</p>
          </div>

          <div className="stat-box">
            <h2>100+</h2>
            <p>Resources</p>
          </div>
        </div>

        <select
          value={career}
          onChange={(e) => setCareer(e.target.value)}
        >
          <option value="">Select Career</option>
          <option value="Web Developer">💻 Web Developer</option>
          <option value="Data Scientist">📊 Data Scientist</option>
          <option value="AI Engineer">🤖 AI Engineer</option>
          <option value="Cyber Security">🔐 Cyber Security</option>
          <option value="Cloud Engineer">☁️ Cloud Engineer</option>
          <option value="Java Developer">☕ Java Developer</option>
          <option value="Python Developer">🐍 Python Developer</option>
          <option value="Data Analyst">📈 Data Analyst</option>
          <option value="Mobile App Developer">
            📱 Mobile App Developer
          </option>
          <option value="DevOps Engineer">
            ⚙️ DevOps Engineer
          </option>
        </select>

        <br />
        <br />

        <button onClick={generateRoadmap}>
          Generate Roadmap
        </button>

        {roadmap.length > 0 && (
          <div style={{ marginTop: "30px" }}>
            <h2>{career} Roadmap</h2>

            <div className="roadmap-container">
              {roadmap.map((step, index) => (
                <div className="step-card" key={index}>
                  <h3>Step {index + 1}</h3>
                  <p>{step}</p>
                </div>
              ))}
            </div>

            <h2>📚 Learning Resources</h2>

            <div className="step-card">
              FreeCodeCamp
            </div>

            <div className="step-card">
              Coursera
            </div>

            <div className="step-card">
              Udemy
            </div>

            <div className="step-card">
              GeeksforGeeks
            </div>

            <h2>🛠 Projects To Build</h2>

            <div className="step-card">
              Beginner Project
            </div>

            <div className="step-card">
              Intermediate Project
            </div>

            <div className="step-card">
              Advanced Project
            </div>

            <h2>💰 Expected Salary</h2>

            <div className="step-card">
              ₹4 LPA - ₹25 LPA
            </div>

            <h2>🏆 Certifications</h2>

            <div className="step-card">
              AWS Certification
            </div>

            <div className="step-card">
              Google Professional Certificate
            </div>

            <div className="step-card">
              Microsoft Azure Fundamentals
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Roadmap;