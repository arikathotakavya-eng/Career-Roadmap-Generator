const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.send("Roadmap Route Working");
});

router.post("/generate", async (req, res) => {
  try {
    const { career } = req.body;

    const roadmaps = {
      "AI Engineer": [
        "Learn Python",
        "Learn Data Structures",
        "Study Machine Learning",
        "Learn Deep Learning",
        "Build AI Projects",
        "Learn MLOps",
        "Apply for AI Engineer Jobs",
      ],

      "Web Developer": [
        "Learn HTML",
        "Learn CSS",
        "Learn JavaScript",
        "Learn React",
        "Learn Node.js",
        "Build Full Stack Projects",
        "Apply for Web Developer Jobs",
      ],

      "Data Scientist": [
        "Learn Python",
        "Learn Statistics",
        "Learn SQL",
        "Learn Pandas & NumPy",
        "Learn Machine Learning",
        "Build Data Projects",
        "Apply for Data Scientist Jobs",
      ],
    };

    res.status(200).json({
      career,
      roadmap:
        roadmaps[career] || [
          "Research the Career",
          "Learn Required Skills",
          "Build Projects",
          "Apply for Jobs",
        ],
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to generate roadmap",
    });
  }
});

module.exports = router;