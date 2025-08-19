const express = require("express");
const router = express.Router();
const { getProjects, addProject, deleteProject } = require("../controllers/projectController");
const { authMiddleware, adminMiddleware } = require("../middleware/authMiddleware");

router.get("/", authMiddleware, getProjects);
router.post("/", authMiddleware, addProject);
router.delete("/:id", authMiddleware, adminMiddleware, deleteProject);

module.exports = router;
