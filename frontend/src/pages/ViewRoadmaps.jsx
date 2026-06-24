import { useEffect, useState } from "react";
import API from "../services/api";

function ViewRoadmaps() {
  const [roadmaps, setRoadmaps] = useState([]);

  useEffect(() => {
    fetchRoadmaps();
  }, []);

  const fetchRoadmaps = async () => {
    try {
      const response = await API.get("/roadmaps");
      setRoadmaps(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Saved Roadmaps</h1>

        {roadmaps.map((item) => (
          <div
            key={item._id}
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              marginBottom: "15px",
            }}
          >
            <h2>{item.career}</h2>

            <p>{item.description}</p>

            <h3>Skills</h3>

            <ul>
              {item.skills.map((skill, index) => (
                <li key={index}>{skill}</li>
              ))}
            </ul>

            <h3>Courses</h3>

            <ul>
              {item.courses.map((course, index) => (
                <li key={index}>{course}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ViewRoadmaps;