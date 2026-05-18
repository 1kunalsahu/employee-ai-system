const express = require("express");
const { generateRecommendation } = require("../controllers/aiController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/recommend", protect, generateRecommendation);

module.exports = router;
