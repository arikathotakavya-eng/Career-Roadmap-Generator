const express = require("express");
const router = express.Router();
const Roadmap = require("../models/Roadmap");

// Generate Roadmap
router.post("/generate", async (req, res) => {
  try {
    const { career } = req.body;

    let roadmap = {};

    if (career === "Web Developer") {
      roadmap = {
        career,
        description: "Become a Full Stack Web Developer",
        skills: [
          "HTML",
          "CSS",
          "JavaScript",
          "React",
          "Node.js",
          "MongoDB",
        ],
        courses: [
          "Frontend Development",
          "Backend Development",
          "MERN Stack",
        ],
      };
    }

    else if (career === "Data Scientist") {
      roadmap = {
        career,
        description: "Become a Data Scientist",
        skills: [
          "Python",
          "Statistics",
          "Machine Learning",
          "Pandas",
          "NumPy",
        ],
        courses: [
          "Python Programming",
          "Data Analysis",
          "Machine Learning",
        ],
      };
    }

    else if (career === "AI Engineer") {
      roadmap = {
        career,
        description: "Become an AI Engineer",
        skills: [
          "Python",
          "Machine Learning",
          "Deep Learning",
          "TensorFlow",
          "PyTorch",
        ],
        courses: [
          "Python",
          "Machine Learning",
          "Deep Learning",
        ],
      };
    }

    else if (career === "Cyber Security") {
      roadmap = {
        career,
        description: "Become a Cyber Security Specialist",
        skills: [
          "Networking",
          "Linux",
          "Ethical Hacking",
          "Penetration Testing",
        ],
        courses: [
          "Cyber Security Fundamentals",
          "Network Security",
          "Ethical Hacking",
        ],
      };
    }

    else if (career === "Cloud Engineer") {
      roadmap = {
        career,
        description: "Become a Cloud Engineer",
        skills: [
          "AWS",
          "Azure",
          "Docker",
          "Kubernetes",
        ],
        courses: [
          "AWS Cloud",
          "Docker",
          "Kubernetes",
        ],
      };
    }

    else if (career === "Java Developer") {
      roadmap = {
        career,
        description: "Become a Java Developer",
        skills: [
          "Java",
          "OOP",
          "Spring Boot",
          "MySQL",
        ],
        courses: [
          "Java Basics",
          "Advanced Java",
          "Spring Boot",
        ],
      };
    }

    else if (career === "Python Developer") {
      roadmap = {
        career,
        description: "Become a Python Developer",
        skills: [
          "Python",
          "Django",
          "Flask",
          "MySQL",
        ],
        courses: [
          "Python Basics",
          "Django",
          "Flask",
        ],
      };
    }

    else if (career === "Data Analyst") {
      roadmap = {
        career,
        description: "Become a Data Analyst",
        skills: [
          "Excel",
          "SQL",
          "Power BI",
          "Python",
        ],
        courses: [
          "Excel",
          "SQL",
          "Power BI",
        ],
      };
    }

    else if (career === "Mobile App Developer") {
      roadmap = {
        career,
        description: "Become a Mobile App Developer",
        skills: [
          "Java",
          "Kotlin",
          "Flutter",
          "React Native",
        ],
        courses: [
          "Android Development",
          "Flutter",
          "React Native",
        ],
      };
    }

    else if (career === "DevOps Engineer") {
      roadmap = {
        career,
        description: "Become a DevOps Engineer",
        skills: [
          "Linux",
          "Docker",
          "Kubernetes",
          "CI/CD",
        ],
        courses: [
          "Linux",
          "Docker",
          "DevOps",
        ],
      };
    }

    else {
      roadmap = {
        career,
        description: "General Career Path",
        skills: [
          "Communication",
          "Problem Solving",
        ],
        courses: [
          "Career Development",
        ],
      };
    }

    const newRoadmap = new Roadmap(roadmap);

    await newRoadmap.save();

    res.status(201).json(newRoadmap);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
});

// View All Roadmaps
router.get("/", async (req, res) => {
  try {
    const roadmaps = await Roadmap.find().sort({
      createdAt: -1,
    });

    res.json(roadmaps);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;