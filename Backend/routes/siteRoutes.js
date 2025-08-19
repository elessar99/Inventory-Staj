const express = require("express");
const router = express.Router();
const { getSites, addSite, deleteSite } = require("../controllers/siteController");
const { authMiddleware, adminMiddleware } = require("../middleware/authMiddleware");


router.get("/:projectId", authMiddleware, getSites);
router.post("/", authMiddleware, addSite);
router.delete("/:id", authMiddleware, adminMiddleware, deleteSite);

module.exports = router;
