const express = require("express");

const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const protect = require("../middleware/authMiddleware");
router.get("/test", protect, (req, res) => {

  res.json({
    message: "Resume route working",
  });

});


router.post(
  "/upload",
  protect,
  upload.single("resume"),
  (req, res) => {

    res.json({
      message: "Resume uploaded successfully",
      file: req.file,
    });

  }
);


module.exports = router;