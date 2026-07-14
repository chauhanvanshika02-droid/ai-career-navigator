const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  getCareerAdvice,
} = require("../controllers/aiController");


router.post(
  "/career-advice",
  protect,
  getCareerAdvice
);


module.exports = router;